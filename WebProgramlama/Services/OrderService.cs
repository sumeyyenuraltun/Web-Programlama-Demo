using AutoMapper;
using Microsoft.EntityFrameworkCore;
using WebProgramlama.Entity;
using WebProgramlama.Model;

namespace WebProgramlama.Services
{
    public class OrderService
    {
        private readonly DemoDbContext _context;
        private readonly IMapper _mapper;

        public OrderService(DemoDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public void AddOrder(Order orderModel)
        {
            var user = _context.Users.Find(orderModel.UserId);
            if (user == null)
            {
                throw new Exception("Kullanıcı bulunamadı.");
            }

            var product = _context.Products.Find(orderModel.ProductId);
            if (product == null)
            {
                throw new Exception("Ürün bulunamadı.");
            }

            if (orderModel.Quantity <= 0)
            {
                throw new Exception("Sipariş adedi 0'dan büyük olmalıdır.");
            }

            if (product.Stock < orderModel.Quantity)
            {
                throw new Exception("Yeterli stok yok.");
            }

            var entity = new OrderEntity
            {
                UserId = orderModel.UserId,
                ProductId = orderModel.ProductId,
                Quantity = orderModel.Quantity,
                TotalPrice = product.Price * orderModel.Quantity,
                OrderDate = DateTime.Now
            };

            product.Stock -= orderModel.Quantity;

            _context.Orders.Add(entity);
            _context.SaveChanges();
        }

        public List<Order> GetAllOrders()
        {
            return _context.Orders
                .Include(o => o.User)
                .Include(o => o.Product)
                .Select(o => new Order
                {
                    Id = o.Id,
                    UserId = o.UserId,
                    UserName = o.User.Name,
                    ProductId = o.ProductId,
                    ProductName = o.Product.Name,
                    Quantity = o.Quantity,
                    TotalPrice = o.TotalPrice,
                    OrderDateFormatted = o.OrderDate.ToString("dd.MM.yyyy HH:mm")
                })
                .ToList();
        }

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

        // ==========================================
        // SQL INJECTION DEMO
        // ==========================================

        // ❌ TEHLİKELİ — String birleştirme ile raw SQL
        public object GetOrdersUnsafe(string productName)
        {
            var rawQuery = $"SELECT * FROM Orders WHERE ProductId IN " +
                           $"(SELECT Id FROM Products WHERE Name = '{productName}')";

            var orders = _context.Orders
                .FromSqlRaw(rawQuery)
                .ToList();

            return new
            {
                Explanation = "TEHLİKELİ: Kullanıcı girdisi doğrudan SQL sorgusuna ekleniyor.",
                UsedQuery = rawQuery,
                Risk = "Saldırgan productName yerine ' OR 1=1 -- girerse TÜM siparişleri çeker.",
                Data = orders
            };
        }

        // ✅ GÜVENLİ — LINQ ile parametrized query
        public object GetOrdersSafe(string productName)
        {
            var orders = _context.Orders
                .AsNoTracking()
                .Include(o => o.Product)
                .Where(o => o.Product.Name == productName)
                .Select(o => new
                {
                    o.Id,
                    o.UserId,
                    o.ProductId,
                    ProductName = o.Product.Name,
                    o.Quantity,
                    o.TotalPrice,
                    OrderDate = o.OrderDate.ToString("dd.MM.yyyy HH:mm")
                })
                .ToList();

            return new
            {
                Explanation = "GÜVENLİ: LINQ kullanıldığı için EF Core otomatik parametrize eder.",
                GeneratedQuery = "SELECT ... FROM Orders WHERE Products.Name = @p0",
                Risk = "Yok. Saldırgan ne girerse girsin sorgu yapısı değişmez.",
                Data = orders
            };
        }
    }


}