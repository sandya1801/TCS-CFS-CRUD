using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using UsersApi.Application.Users;

namespace UsersApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class UsersController(IUserService userService) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<UserDto>>> GetUsers(CancellationToken cancellationToken)
    {
        return Ok(await userService.GetAllAsync(cancellationToken));
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<UserDto>> GetUser(int id, CancellationToken cancellationToken)
    {
        var user = await userService.GetByIdAsync(id, cancellationToken);
        return user is null ? NotFound() : Ok(user);
    }

    [HttpPost]
    public async Task<ActionResult<UserDto>> CreateUser(
        [FromBody] UserRequest request,
        CancellationToken cancellationToken)
    {
        var user = await userService.CreateAsync(request.ToCreateCommand(), cancellationToken);
        return CreatedAtAction(nameof(GetUser), new { id = user.Id }, user);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateUser(
        int id,
        [FromBody] UserRequest request,
        CancellationToken cancellationToken)
    {
        var updated = await userService.UpdateAsync(id, request.ToUpdateCommand(), cancellationToken);
        return updated ? NoContent() : NotFound();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteUser(int id, CancellationToken cancellationToken)
    {
        var deleted = await userService.DeleteAsync(id, cancellationToken);
        return deleted ? NoContent() : NotFound();
    }
}

public sealed class UserRequest
{
    [Required, StringLength(100, MinimumLength = 2)]
    public string Name { get; init; } = string.Empty;

    [Range(0, 120)]
    public int Age { get; init; }

    [Required]
    public string City { get; init; } = string.Empty;

    [Required]
    public string State { get; init; } = string.Empty;

    [Required, StringLength(10, MinimumLength = 4)]
    public string Pincode { get; init; } = string.Empty;

    public CreateUserCommand ToCreateCommand() =>
        new(Name.Trim(), Age, City.Trim(), State.Trim(), Pincode.Trim());

    public UpdateUserCommand ToUpdateCommand() =>
        new(Name.Trim(), Age, City.Trim(), State.Trim(), Pincode.Trim());
}