// UserService.cs içine eklenecek metot
// Gerekli using: using Microsoft.EntityFrameworkCore;

public object SqlInjectionDemo(string email)
{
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

    var unsafeSql = $"SELECT * FROM Users WHERE Email = '{email}'";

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
