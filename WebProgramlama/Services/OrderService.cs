using AutoMapper;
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
            // 1. Model'i Entity'ye çevir
            var entity = _mapper.Map<OrderEntity>(orderModel);

            // 2. Opsiyonel: İş mantığı (Örn: Tarihi tam şu an olarak set et)
            entity.OrderDate = DateTime.Now;

            // 3. Veri tabanına kaydet
            _context.Orders.Add(entity);
            _context.SaveChanges();
        }

        public List<Order> GetAllOrders()
        {
            var orderEntities = _context.Orders.ToList();

            // Entity listesini Model listesine çevirip döndür
            return _mapper.Map<List<Order>>(orderEntities);
        }
    }
}