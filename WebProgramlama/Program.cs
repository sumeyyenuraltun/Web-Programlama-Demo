using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;
using WebProgramlama;
using WebProgramlama.Services;
using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy => policy.WithOrigins("http://localhost:5173") // React portu
                        .AllowAnyMethod()
                        .AllowAnyHeader());
});
// 🔹 SERVICES
builder.Services.AddControllers();

// 🔥 Swagger servisleri
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddOpenApi();



// SQLite
builder.Services.AddDbContext<DemoDbContext>(options =>
    options.UseSqlite("Data Source=app.db"));

// AutoMapper
builder.Services.AddAutoMapper(typeof(Program));

// Service
builder.Services.AddScoped<UserService>();
builder.Services.AddScoped<ProductService>();
builder.Services.AddScoped<OrderService>();

var app = builder.Build();
app.UseCors("AllowReactApp");

// app kısmı
app.MapOpenApi();
app.UseSwaggerUI(options => {
    options.SwaggerEndpoint("/openapi/v1.json", "v1");
});

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();