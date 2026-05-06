using AutoMapper;
using WebProgramlama.Entity;
using WebProgramlama.Model;


namespace WebProgramlama.Services
{
    public class ProductService
    {
        private readonly DemoDbContext _context;
        private readonly IMapper _mapper;

        public ProductService(DemoDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        // Yeni Ürün Ekleme (Model -> Entity)
        public void AddProduct(Product product)
        {
            var entity = _mapper.Map<ProductEntity>(product);
            _context.Products.Add(entity);
            _context.SaveChanges();
        }

        // Tüm Ürünleri Getirme (Entity -> Model)
        public List<Product> GetAll()
        {
            return _context.Products
                .Select(e => _mapper.Map<Product>(e))
                .ToList();
        }

        // Tek bir ürün getirme (Opsiyonel - İhtiyacın olabilir)
        public Product? GetById(int id)
        {
            var entity = _context.Products.Find(id);
            return _mapper.Map<Product>(entity);
        }
    }
}