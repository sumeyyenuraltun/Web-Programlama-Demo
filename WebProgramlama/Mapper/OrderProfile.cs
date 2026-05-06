using AutoMapper;
using WebProgramlama.Entity;
using WebProgramlama.Model;

namespace WebProgramlama.Mapper
{
    public class OrderProfile : Profile
    {
        public OrderProfile()
        {
            // Entity -> Model (Listelerken tarih formatlıyoruz)
            CreateMap<OrderEntity, Order>()
                .ForMember(dest => dest.OrderDateFormatted,
                           opt => opt.MapFrom(src => src.OrderDate.ToString("dd.MM.yyyy")));

            // Model -> Entity (Ekleme yaparken)
            CreateMap<Order, OrderEntity>();
        }
    }
}