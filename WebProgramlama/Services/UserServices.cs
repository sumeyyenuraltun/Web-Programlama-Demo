using AutoMapper;
using Microsoft.EntityFrameworkCore;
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

        public object SqlInjectionDemo(string email)
        {
            // Güvenli EF Core / LINQ sorgusu
            var safeResult = _context.Users
                .AsNoTracking()
                .Where(u => u.Email == email)
                .Select(u => new
                {
                    u.Id,
                    u.Name,
                    u.Age,
                    u.Email
                })
                .ToList();

            // Riskli string birleştirme ile oluşacak SQL örneği
            var unsafeSql = $"SELECT * FROM Users WHERE Email = '{email}'";

            // Demo amaçlı basit injection algılama
            var looksLikeInjection =
                email.Contains("' OR '1'='1", StringComparison.OrdinalIgnoreCase) ||
                email.Contains("OR 1=1", StringComparison.OrdinalIgnoreCase);

            var simulatedUnsafeResult = looksLikeInjection
                ? _context.Users
                    .AsNoTracking()
                    .Select(u => new
                    {
                        u.Id,
                        u.Name,
                        u.Age,
                        u.Email
                    })
                    .ToList()
                : safeResult;

            return new
            {
                Input = email,

                SafeEfCoreLinq = new
                {
                    Linq = "Users.Where(u => u.Email == email)",
                    SqlShape = "SELECT * FROM Users WHERE Email = @p0",
                    Parameter = $"@p0 = \"{email}\"",
                    ResultCount = safeResult.Count,
                    Result = safeResult,
                    Meaning = "Input SQL komutu olarak değil, parametre değeri olarak kullanıldı."
                },

                UnsafeStringSqlSimulation = new
                {
                    SqlIfConcatenated = unsafeSql,
                    ResultCount = simulatedUnsafeResult.Count,
                    Result = simulatedUnsafeResult,
                    Meaning = looksLikeInjection
                        ? "Bu input string SQL'e eklenirse OR '1'='1' koşulu sorgunun parçası olabilir ve tüm kullanıcılar dönebilir."
                        : "Injection paterni algılanmadı; normal email araması gibi davranır."
                }
            };
        }
    }
}
