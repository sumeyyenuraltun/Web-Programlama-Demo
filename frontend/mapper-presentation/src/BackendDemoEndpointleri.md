# Backend Demo Endpointleri

Bu dosyadaki kodları mevcut backend dosyalarına ekle.

Amaç:
- N+1 problemini Orders/User/Product tabloları üzerinden canlı göstermek
- Include/optimized okuma farkını göstermek
- SQL Injection denemesini Users.Email üzerinden güvenli EF/LINQ ve riskli string SQL simülasyonu olarak göstermek

---

## 1) OrderService.cs

Dosyanın üstüne şu using yoksa ekle:

```csharp
using Microsoft.EntityFrameworkCore;
```

`OrderService` class'ının içine, mevcut metotların altına şu iki metodu ekle:

```csharp
public object GetOrdersWithNPlusOneDemo()
{
    var querySteps = new List<string>();
    var result = new List<object>();

    // 1 sorgu: Orders tablosunu çekiyoruz
    var orders = _context.Orders
        .AsNoTracking()
        .ToList();

    querySteps.Add("1) Orders tablosu okundu: SELECT * FROM Orders");

    var queryCount = 1;

    foreach (var order in orders)
    {
        // Her sipariş için ayrı User sorgusu
        var user = _context.Users
            .AsNoTracking()
            .FirstOrDefault(u => u.Id == order.UserId);

        queryCount++;
        querySteps.Add($"User sorgusu: SELECT * FROM Users WHERE Id = {order.UserId}");

        // Her sipariş için ayrı Product sorgusu
        var product = _context.Products
            .AsNoTracking()
            .FirstOrDefault(p => p.Id == order.ProductId);

        queryCount++;
        querySteps.Add($"Product sorgusu: SELECT * FROM Products WHERE Id = {order.ProductId}");

        result.Add(new
        {
            order.Id,
            order.UserId,
            UserName = user?.Name,
            order.ProductId,
            ProductName = product?.Name,
            order.Quantity,
            order.TotalPrice,
            OrderDate = order.OrderDate.ToString("dd.MM.yyyy HH:mm")
        });
    }

    return new
    {
        Explanation = "N+1 demo: Önce Orders okunur, sonra her sipariş için User ve Product ayrı ayrı sorgulanır.",
        OrderCount = orders.Count,
        Formula = "1 + 2N",
        QueryCount = queryCount,
        Steps = querySteps,
        Data = result
    };
}

public object GetOrdersOptimizedDemo()
{
    var orders = _context.Orders
        .AsNoTracking()
        .Include(o => o.User)
        .Include(o => o.Product)
        .Select(o => new
        {
            o.Id,
            o.UserId,
            UserName = o.User.Name,
            o.ProductId,
            ProductName = o.Product.Name,
            o.Quantity,
            o.TotalPrice,
            OrderDate = o.OrderDate.ToString("dd.MM.yyyy HH:mm")
        })
        .ToList();

    return new
    {
        Explanation = "Optimize demo: Orders, User ve Product ilişkileri Include ile birlikte yüklenir.",
        ApproximateQueryCount = 1,
        UsedMethod = "Include(o => o.User).Include(o => o.Product)",
        Data = orders
    };
}
```

---

## 2) OrderController.cs

`OrderController` class'ının içine şu endpointleri ekle:

```csharp
[HttpGet("n-plus-one-demo")]
public IActionResult GetNPlusOneDemo()
{
    var result = _service.GetOrdersWithNPlusOneDemo();
    return Ok(result);
}

[HttpGet("optimized-demo")]
public IActionResult GetOptimizedDemo()
{
    var result = _service.GetOrdersOptimizedDemo();
    return Ok(result);
}
```

Swagger'da oluşacak endpointler:

```text
GET /api/Order/n-plus-one-demo
GET /api/Order/optimized-demo
```

---

## 3) UserService.cs

Dosyanın üstüne şu using yoksa ekle:

```csharp
using Microsoft.EntityFrameworkCore;
```

`UserService` class'ının içine şu metodu ekle:

```csharp
public object SqlInjectionDemo(string email)
{
    // Güvenli EF Core / LINQ sorgusu
    var safeResult = _context.Users
        .AsNoTracking()
        .Where(u => u.Email == email)
        .Select(u => new
        {
            u.Id,
            u.Name,
            u.Age,
            u.Email
        })
        .ToList();

    // Riskli string birleştirme ile oluşacak SQL örneği
    var unsafeSql = $"SELECT * FROM Users WHERE Email = '{email}'";

    // Demo amaçlı basit injection algılama
    var looksLikeInjection =
        email.Contains("' OR '1'='1", StringComparison.OrdinalIgnoreCase) ||
        email.Contains("OR 1=1", StringComparison.OrdinalIgnoreCase);

    var simulatedUnsafeResult = looksLikeInjection
        ? _context.Users
            .AsNoTracking()
            .Select(u => new
            {
                u.Id,
                u.Name,
                u.Age,
                u.Email
            })
            .ToList()
        : safeResult;

    return new
    {
        Input = email,

        SafeEfCoreLinq = new
        {
            Linq = "Users.Where(u => u.Email == email)",
            SqlShape = "SELECT * FROM Users WHERE Email = @p0",
            Parameter = $"@p0 = \"{email}\"",
            ResultCount = safeResult.Count,
            Result = safeResult,
            Meaning = "Input SQL komutu olarak değil, parametre değeri olarak kullanıldı."
        },

        UnsafeStringSqlSimulation = new
        {
            SqlIfConcatenated = unsafeSql,
            ResultCount = simulatedUnsafeResult.Count,
            Result = simulatedUnsafeResult,
            Meaning = looksLikeInjection
                ? "Bu input string SQL'e eklenirse OR '1'='1' koşulu sorgunun parçası olabilir ve tüm kullanıcılar dönebilir."
                : "Injection paterni algılanmadı; normal email araması gibi davranır."
        }
    };
}
```

---

## 4) UserController.cs

`UserController` class'ının içine şu endpointi ekle:

```csharp
[HttpGet("sql-injection-demo")]
public IActionResult SqlInjectionDemo([FromQuery] string email)
{
    var result = _service.SqlInjectionDemo(email);
    return Ok(result);
}
```

Swagger'da oluşacak endpoint:

```text
GET /api/User/sql-injection-demo?email=ali@example.com' OR '1'='1
```

---

## 5) Frontend kullanımı

`AdvancedDemoPanels.jsx` dosyasını frontend'e ekledikten sonra `DataMapperDemo.jsx` içinde import et:

```jsx
import AdvancedDemoPanels from "./components/AdvancedDemoPanels";
```

Eğer dosyayı `src` içine direkt koyarsan:

```jsx
import AdvancedDemoPanels from "./AdvancedDemoPanels";
```

Demo ekranında uygun bir yere ekle:

```jsx
<AdvancedDemoPanels apiBase="https://localhost:7132/api" />
```

Portun farklıysa `7132` kısmını kendi backend portunla değiştir.
