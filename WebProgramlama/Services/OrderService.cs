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
    }
}