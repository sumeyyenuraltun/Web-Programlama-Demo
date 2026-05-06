using AutoMapper;
using WebProgramlama.Entity;
using WebProgramlama.Model;

namespace WebProgramlama.Mapper
{
    public class ProductProfile : Profile
    {
        public ProductProfile()
        {
            // Model -> Entity (Ekleme yaparken)
            CreateMap<Product, ProductEntity>()
                .ForMember(dest => dest.Name,
                           opt => opt.MapFrom(src => src.ProductName));

            // Entity -> Model (Veri listelerken)
            CreateMap<ProductEntity, Product>()
                .ForMember(dest => dest.ProductName,
                           opt => opt.MapFrom(src => src.Name));
        }
    }
}