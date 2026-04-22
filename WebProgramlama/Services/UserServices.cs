using AutoMapper;
using WebProgramlama.Entity;
using WebProgramlama.Model;

namespace WebProgramlama.Services
{
    public class UserService
    {
        private readonly DemoDbContext _context;
        private readonly IMapper _mapper;

        public UserService(DemoDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public void AddUser(User user)
        {
            var entity = _mapper.Map<UserEntity>(user);
            _context.Users.Add(entity);
            _context.SaveChanges();
        }

        public List<User> GetAll()
        {
            return _context.Users
                .Select(e => _mapper.Map<User>(e))
                .ToList();
        }
    }
}
