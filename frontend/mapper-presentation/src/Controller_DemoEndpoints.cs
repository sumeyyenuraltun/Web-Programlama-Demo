// OrderController.cs içine eklenecek endpointler

[HttpGet("n-plus-one-demo")]
public IActionResult GetNPlusOneDemo()
{
    var result = _service.GetOrdersWithNPlusOneDemo();
    return Ok(result);
}

[HttpGet("optimized-demo")]
public IActionResult GetOptimizedDemo()
{
    var result = _service.GetOrdersOptimizedDemo();
    return Ok(result);
}


// UserController.cs içine eklenecek endpoint

[HttpGet("sql-injection-demo")]
public IActionResult SqlInjectionDemo([FromQuery] string email)
{
    var result = _service.SqlInjectionDemo(email);
    return Ok(result);
}
