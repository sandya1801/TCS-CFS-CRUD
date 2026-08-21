namespace UsersApi.Application.Users;

public sealed record UserDto(int Id, string Name, int Age, string City, string State, string Pincode);

public sealed record CreateUserCommand(string Name, int Age, string City, string State, string Pincode);

public sealed record UpdateUserCommand(string Name, int Age, string City, string State, string Pincode);