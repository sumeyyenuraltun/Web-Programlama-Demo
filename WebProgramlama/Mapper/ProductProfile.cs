using AutoMapper;
using WebProgramlama.Entity;
using WebProgramlama.Model;

namespace WebProgramlama.Mapper
{
    public class ProductProfile : Profile
    {
        public ProductProfile()
        {
            CreateMap<Product, ProductEntity>()
                .ForMember(dest => dest.Name,
                           opt => opt.MapFrom(src => src.ProductName));

            CreateMap<ProductEntity, Product>()
                .ForMember(dest => dest.ProductName,
                           opt => opt.MapFrom(src => src.Name))
                .ForMember(dest => dest.CategoryName,
                           opt => opt.MapFrom(src => src.Category.Name));
        }
    }
}