using UsersApi.Domain.Entities;

namespace UsersApi.Application.Users;

public sealed class UserService(IUserRepository repository) : IUserService
{
    public async Task<IReadOnlyList<UserDto>> GetAllAsync(CancellationToken cancellationToken)
    {
        var users = await repository.GetAllAsync(cancellationToken);
        return users.Select(ToDto).ToList();
    }

    public async Task<UserDto?> GetByIdAsync(int id, CancellationToken cancellationToken)
    {
        var user = await repository.GetByIdAsync(id, cancellationToken);
        return user is null ? null : ToDto(user);
    }

    public async Task<UserDto> CreateAsync(CreateUserCommand command, CancellationToken cancellationToken)
    {
        var user = new User(command.Name, command.Age, command.City, command.State, command.Pincode);
        await repository.AddAsync(user, cancellationToken);
        await repository.SaveChangesAsync(cancellationToken);
        return ToDto(user);
    }

    public async Task<bool> UpdateAsync(
        int id,
        UpdateUserCommand command,
        CancellationToken cancellationToken)
    {
        var user = await repository.GetByIdAsync(id, cancellationToken);
        if (user is null)
        {
            return false;
        }

        user.Update(command.Name, command.Age, command.City, command.State, command.Pincode);
        await repository.SaveChangesAsync(cancellationToken);
        return true;
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken)
    {
        var user = await repository.GetByIdAsync(id, cancellationToken);
        if (user is null)
        {
            return false;
        }

        repository.Remove(user);
        await repository.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static UserDto ToDto(User user) =>
        new(user.Id, user.Name, user.Age, user.City, user.State, user.Pincode);
}