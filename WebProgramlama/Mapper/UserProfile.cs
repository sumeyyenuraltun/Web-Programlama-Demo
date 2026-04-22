using AutoMapper;
using WebProgramlama.Entity;
using WebProgramlama.Model;

namespace WebProgramlama.Mapper
{
    
    public class UserProfile : Profile
    {
        public UserProfile()
        {
            CreateMap<User, UserEntity>()
                .ForMember(dest => dest.Name,
                           opt => opt.MapFrom(src => src.FullName));

            CreateMap<UserEntity, User>()
                .ForMember(dest => dest.FullName,
                           opt => opt.MapFrom(src => src.Name));
        }
    }
}
