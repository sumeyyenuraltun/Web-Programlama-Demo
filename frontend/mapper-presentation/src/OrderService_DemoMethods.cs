// OrderService.cs içine eklenecek metotlar
// Gerekli using: using Microsoft.EntityFrameworkCore;

public object GetOrdersWithNPlusOneDemo()
{
    var querySteps = new List<string>();
    var result = new List<object>();

    var orders = _context.Orders
        .AsNoTracking()
        .ToList();

    querySteps.Add("1) Orders tablosu okundu: SELECT * FROM Orders");

    var queryCount = 1;

    foreach (var order in orders)
    {
        var user = _context.Users
            .AsNoTracking()
            .FirstOrDefault(u => u.Id == order.UserId);

        queryCount++;
        querySteps.Add($"User sorgusu: SELECT * FROM Users WHERE Id = {order.UserId}");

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
