namespace UsersApi.Domain.Entities;

public sealed class User
{
    private User()
    {
    }

    public User(string name, int age, string city, string state, string pincode)
    {
        Update(name, age, city, state, pincode);
    }

    public int Id { get; private set; }
    public string Name { get; private set; } = string.Empty;
    public int Age { get; private set; }
    public string City { get; private set; } = string.Empty;
    public string State { get; private set; } = string.Empty;
    public string Pincode { get; private set; } = string.Empty;

    public void Update(string name, int age, string city, string state, string pincode)
    {
        Name = name;
        Age = age;
        City = city;
        State = state;
        Pincode = pincode;
    }
}