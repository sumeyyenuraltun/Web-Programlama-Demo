using Microsoft.EntityFrameworkCore;
using WebProgramlama;
using WebProgramlama.Entity;
using WebProgramlama.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy => policy.WithOrigins("http://localhost:5173")
                        .AllowAnyMethod()
                        .AllowAnyHeader());
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddOpenApi();

builder.Services.AddDbContext<DemoDbContext>(options =>
    options.UseSqlite("Data Source=app.db"));

builder.Services.AddAutoMapper(typeof(Program));

builder.Services.AddScoped<UserService>();
builder.Services.AddScoped<ProductService>();
builder.Services.AddScoped<OrderService>();
builder.Services.AddScoped<ReviewService>();
builder.Services.AddScoped<CategoryService>();

var app = builder.Build();
app.UseCors("AllowReactApp");

using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<DemoDbContext>();
    context.Database.Migrate();

    if (!context.Categories.Any())
    {
        context.Categories.AddRange(
            new CategoryEntity { Name = "Elektronik" },
            new CategoryEntity { Name = "Aksesuar" }
        );
        context.SaveChanges();
    }

    if (!context.Users.Any())
    {
        context.Users.AddRange(
            new UserEntity { Name = "Ahmet Yılmaz", Age = 22, Email = "ahmet@example.com" },
            new UserEntity { Name = "Zeynep Demir", Age = 21, Email = "zeynep@example.com" },
            new UserEntity { Name = "Mehmet Kaya", Age = 24, Email = "mehmet@example.com" }
        );
        context.SaveChanges();
    }

    if (!context.Products.Any())
    {
        var elektronik = context.Categories.First(c => c.Name == "Elektronik");
        var aksesuar = context.Categories.First(c => c.Name == "Aksesuar");

        context.Products.AddRange(
            new ProductEntity { Name = "Laptop", CategoryId = elektronik.Id, Price = 30000, Stock = 10 },
            new ProductEntity { Name = "Mouse", CategoryId = aksesuar.Id, Price = 750, Stock = 25 },
            new ProductEntity { Name = "Klavye", CategoryId = aksesuar.Id, Price = 1500, Stock = 15 }
        );
        context.SaveChanges();
    }

    if (!context.Orders.Any())
    {
        var firstUser = context.Users.First();
        var laptop = context.Products.First(p => p.Name == "Laptop");
        var mouse = context.Products.First(p => p.Name == "Mouse");

        context.Orders.AddRange(
            new OrderEntity
            {
                UserId = firstUser.Id,
                ProductId = laptop.Id,
                Quantity = 1,
                TotalPrice = laptop.Price,
                OrderDate = DateTime.Now
            },
            new OrderEntity
            {
                UserId = firstUser.Id,
                ProductId = mouse.Id,
                Quantity = 2,
                TotalPrice = mouse.Price * 2,
                OrderDate = DateTime.Now
            }
        );
        laptop.Stock -= 1;
        mouse.Stock -= 2;
        context.SaveChanges();
    }

    if (!context.Reviews.Any())
    {
        var firstUser = context.Users.First();
        var laptop = context.Products.First(p => p.Name == "Laptop");

        context.Reviews.Add(new ReviewEntity
        {
            UserId = firstUser.Id,
            ProductId = laptop.Id,
            Rating = 5,
            Feedback = "Harika bir ürün!",
            CreatedAt = DateTime.Now
        });
        context.SaveChanges();
    }
}

app.MapOpenApi();
app.UseSwaggerUI(options =>
{
    options.SwaggerEndpoint("/openapi/v1.json", "v1");
});
app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();
app.Run();