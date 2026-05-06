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

// Controllers
builder.Services.AddControllers();

// Swagger / OpenAPI
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddOpenApi();

// SQLite
builder.Services.AddDbContext<DemoDbContext>(options =>
    options.UseSqlite("Data Source=app.db"));

// AutoMapper
builder.Services.AddAutoMapper(typeof(Program));

// Services
builder.Services.AddScoped<UserService>();
builder.Services.AddScoped<ProductService>();
builder.Services.AddScoped<OrderService>();

var app = builder.Build();

app.UseCors("AllowReactApp");

// Database seed
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<DemoDbContext>();

    context.Database.Migrate();

    if (!context.Users.Any())
    {
        context.Users.AddRange(
            new UserEntity
            {
                Name = "Ahmet Yılmaz",
                Age = 22,
                Email = "ahmet@example.com"
            },
            new UserEntity
            {
                Name = "Zeynep Demir",
                Age = 21,
                Email = "zeynep@example.com"
            },
            new UserEntity
            {
                Name = "Mehmet Kaya",
                Age = 24,
                Email = "mehmet@example.com"
            }
        );

        context.SaveChanges();
    }

    if (!context.Products.Any())
    {
        context.Products.AddRange(
            new ProductEntity
            {
                Name = "Laptop",
                Category = "Elektronik",
                Price = 30000,
                Stock = 10
            },
            new ProductEntity
            {
                Name = "Mouse",
                Category = "Aksesuar",
                Price = 750,
                Stock = 25
            },
            new ProductEntity
            {
                Name = "Klavye",
                Category = "Aksesuar",
                Price = 1500,
                Stock = 15
            }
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
}

// Swagger / OpenAPI
app.MapOpenApi();

app.UseSwaggerUI(options =>
{
    options.SwaggerEndpoint("/openapi/v1.json", "v1");
});

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();