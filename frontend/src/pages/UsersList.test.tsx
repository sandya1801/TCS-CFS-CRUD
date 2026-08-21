import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import UsersList from "./UsersList";

describe("UsersList Component", () => {
  beforeEach(() => {
    vi.restoreAllMocks();

    // Mock console.error so failed API tests don't
    // produce unnecessary console output.
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  // ==================================================
  // 1. Loading state
  // ==================================================

  it("should display loading message while fetching users", () => {
    vi.spyOn(globalThis, "fetch").mockReturnValue(
      new Promise(() => {})
    );

    render(<UsersList />);

    expect(
      screen.getByText("Loading users...")
    ).toBeInTheDocument();
  });

  // ==================================================
  // 2. Successfully fetch and display users
  // ==================================================

  it("should fetch and display users successfully", async () => {
    const users = [
      {
        id: 1,
        name: "Sandya",
        age: 25,
        city: "Bangalore",
        state: "Karnataka",
        pincode: "560001",
      },
      {
        id: 2,
        name: "Rahul",
        age: 30,
        city: "Mysore",
        state: "Karnataka",
        pincode: "570001",
      },
    ];

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue({
        ok: true,
        json: async () => users,
      } as Response);

    render(<UsersList />);

    expect(
      screen.getByText("Loading users...")
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(
        screen.getByRole("heading", {
          name: "Users List",
        })
      ).toBeInTheDocument();
    });

    expect(
      screen.getByText("Sandya")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Rahul")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Bangalore")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Mysore")
    ).toBeInTheDocument();


    expect(
      screen.getByText("560001")
    ).toBeInTheDocument();

    expect(fetchMock).toHaveBeenCalledTimes(1);

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:5003/api/Users"
    );
  });

  // ==================================================
  // 3. Display correct table headers
  // ==================================================

  it("should display all table headers", async () => {
    const users = [
      {
        id: 1,
        name: "Sandya",
        age: 25,
        city: "Bangalore",
        state: "Karnataka",
        pincode: "560001",
      },
    ];

    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => users,
    } as Response);

    render(<UsersList />);

    await waitFor(() => {
      expect(
        screen.getByRole("table")
      ).toBeInTheDocument();
    });

    expect(
      screen.getByRole("columnheader", {
        name: "ID",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("columnheader", {
        name: "Name",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("columnheader", {
        name: "Age",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("columnheader", {
        name: "City",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("columnheader", {
        name: "State",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("columnheader", {
        name: "Pincode",
      })
    ).toBeInTheDocument();
  });

  // ==================================================
  // 4. Display user information correctly
  // ==================================================

  it("should display user information in the table", async () => {
    const users = [
      {
        id: 10,
        name: "John",
        age: 35,
        city: "Chennai",
        state: "Tamil Nadu",
        pincode: "600001",
      },
    ];

    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => users,
    } as Response);

    render(<UsersList />);

    await waitFor(() => {
      expect(
        screen.getByText("John")
      ).toBeInTheDocument();
    });

    expect(
      screen.getByText("35")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Chennai")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Tamil Nadu")
    ).toBeInTheDocument();

    expect(
      screen.getByText("600001")
    ).toBeInTheDocument();

    expect(
      screen.getByText("10")
    ).toBeInTheDocument();
  });

  // ==================================================
  // 5. Empty users list
  // ==================================================

  it("should display No users found when API returns empty array", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => [],
    } as Response);

    render(<UsersList />);

    await waitFor(() => {
      expect(
        screen.getByText("No users found.")
      ).toBeInTheDocument();
    });

    expect(
      screen.getByRole("link", {
        name: "Add First User",
      })
    ).toBeInTheDocument();
  });

  // ==================================================
  // 6. Add User link
  // ==================================================

  it("should display Add User link", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => [],
    } as Response);

    render(<UsersList />);

    await waitFor(() => {
      expect(
        screen.getByRole("link", {
          name: "+ Add User",
        })
      ).toBeInTheDocument();
    });

    const addUserLink = screen.getByRole(
      "link",
      {
        name: "+ Add User",
      }
    );

    expect(addUserLink).toHaveAttribute(
      "href",
      "/users/add"
    );
  });

  // ==================================================
  // 7. Error handling
  // ==================================================

  it("should display error message when API request fails", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: false,
    } as Response);

    render(<UsersList />);

    await waitFor(() => {
      expect(
        screen.getByText("Unable to load users")
      ).toBeInTheDocument();
    });

    expect(
      screen.getByRole("button", {
        name: "Retry",
      })
    ).toBeInTheDocument();
  });

  // ==================================================
  // 8. Error when fetch throws exception
  // ==================================================

  it("should display error when fetch throws an exception", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(
      new Error("Network error")
    );

    render(<UsersList />);

    await waitFor(() => {
      expect(
        screen.getByText("Unable to load users")
      ).toBeInTheDocument();
    });
  });

  // ==================================================
  // 9. Retry button
  // ==================================================

  it("should retry fetching users when Retry button is clicked", async () => {
    const user = userEvent.setup();

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce({
        ok: false,
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [
          {
            id: 1,
            name: "Sandya",
            age: 25,
            city: "Bangalore",
            state: "Karnataka",
            pincode: "560001",
          },
        ],
      } as Response);

    render(<UsersList />);

    await waitFor(() => {
      expect(
        screen.getByText("Unable to load users")
      ).toBeInTheDocument();
    });

    const retryButton = screen.getByRole(
      "button",
      {
        name: "Retry",
      }
    );

    await user.click(retryButton);

    await waitFor(() => {
      expect(
        screen.getByText("Sandya")
      ).toBeInTheDocument();
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  // ==================================================
  // 10. Multiple users
  // ==================================================

  it("should render multiple users", async () => {
    const users = [
      {
        id: 1,
        name: "Sandya",
        age: 25,
        city: "Bangalore",
        state: "Karnataka",
        pincode: "560001",
      },
      {
        id: 2,
        name: "Rahul",
        age: 30,
        city: "Mysore",
        state: "Karnataka",
        pincode: "570001",
      },
      {
        id: 3,
        name: "Priya",
        age: 28,
        city: "Chennai",
        state: "Tamil Nadu",
        pincode: "600001",
      },
    ];

    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => users,
    } as Response);

    render(<UsersList />);

    await waitFor(() => {
      expect(
        screen.getByText("Sandya")
      ).toBeInTheDocument();
    });

    expect(
      screen.getByText("Rahul")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Priya")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Bangalore")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Mysore")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Chennai")
    ).toBeInTheDocument();
  });
});