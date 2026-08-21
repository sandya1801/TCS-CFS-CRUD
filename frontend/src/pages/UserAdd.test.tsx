import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import UserAdd from "./UserAdd";

describe("UserAdd Component", () => {
  beforeEach(() => {
    vi.restoreAllMocks();

    // Mock alert
    vi.stubGlobal("alert", vi.fn());

    // Mock window.location.href
    Object.defineProperty(window, "location", {
      writable: true,
      value: {
        href: "/users/add",
      },
    });
  });

  // --------------------------------------------------
  // 1. Component rendering
  // --------------------------------------------------

  it("should render the Add User form", () => {
    render(<UserAdd />);

    expect(
      screen.getByRole("heading", { name: "Add User" })
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/name/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/age/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/city/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/state/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/pincode/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Save User",
      })
    ).toBeInTheDocument();
  });

  // --------------------------------------------------
  // 2. Required field validation
  // --------------------------------------------------

  it("should show required validation messages when form is submitted empty", async () => {
    const user = userEvent.setup();

    render(<UserAdd />);

    await user.click(
      screen.getByRole("button", {
        name: "Save User",
      })
    );

    expect(
      screen.getByText("Name is required")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Age is required")
    ).toBeInTheDocument();

    expect(
      screen.getByText("City is required")
    ).toBeInTheDocument();

    expect(
      screen.getByText("State is required")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Pincode is required")
    ).toBeInTheDocument();
  });

  // --------------------------------------------------
  // 3. Name minimum length
  // --------------------------------------------------

  it("should validate name minimum length", async () => {
    const user = userEvent.setup();

    render(<UserAdd />);

    await user.type(
      screen.getByLabelText(/name/i),
      "A"
    );

    await user.click(
      screen.getByRole("button", {
        name: "Save User",
      })
    );

    expect(
      screen.getByText(
        "Name must be at least 2 characters"
      )
    ).toBeInTheDocument();
  });

  // --------------------------------------------------
  // 4. Name maximum length
  // --------------------------------------------------

  it("should validate name maximum length", async () => {
    const user = userEvent.setup();

    render(<UserAdd />);

    const name = "A".repeat(101);

    const nameInput = screen.getByLabelText(
      /name/i
    );

    // maxLength prevents typing more than 100 characters
    await user.type(nameInput, name);

    expect(nameInput).toHaveValue(
      "A".repeat(100)
    );
  });

  // --------------------------------------------------
  // 7. City validation
  // --------------------------------------------------

  it("should show city required validation", async () => {
    const user = userEvent.setup();

    render(<UserAdd />);

    await user.click(
      screen.getByRole("button", {
        name: "Save User",
      })
    );

    expect(
      screen.getByText("City is required")
    ).toBeInTheDocument();
  });

  // --------------------------------------------------
  // 8. State validation
  // --------------------------------------------------

  it("should show state required validation", async () => {
    const user = userEvent.setup();

    render(<UserAdd />);

    await user.click(
      screen.getByRole("button", {
        name: "Save User",
      })
    );

    expect(
      screen.getByText("State is required")
    ).toBeInTheDocument();
  });

  // --------------------------------------------------
  // 9. Pincode minimum length
  // --------------------------------------------------

  it("should validate pincode minimum length", async () => {
    const user = userEvent.setup();

    render(<UserAdd />);

    await user.type(
      screen.getByLabelText(/pincode/i),
      "123"
    );

    await user.click(
      screen.getByRole("button", {
        name: "Save User",
      })
    );

    expect(
      screen.getByText(
        "Pincode must be between 4 and 10 characters"
      )
    ).toBeInTheDocument();
  });

  // --------------------------------------------------
  // 10. Pincode maximum length
  // --------------------------------------------------

  it("should not allow pincode longer than 10 characters", async () => {
    const user = userEvent.setup();

    render(<UserAdd />);

    const pincodeInput =
      screen.getByLabelText(/pincode/i);

    await user.type(
      pincodeInput,
      "12345678901"
    );

    expect(pincodeInput).toHaveValue(
      "1234567890"
    );
  });

  // --------------------------------------------------
  // 11. Successful form submission
  // --------------------------------------------------

  it("should submit the form successfully", async () => {
    const user = userEvent.setup();

    const mockResponse = {
      id: 1,
      name: "Sandya",
      age: 25,
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560001",
    };

    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue({
        ok: true,
        json: async () => mockResponse,
      } as Response);

    render(<UserAdd />);

    // Enter form data
    await user.type(
      screen.getByLabelText(/name/i),
      "Sandya"
    );

    await user.type(
      screen.getByLabelText(/age/i),
      "25"
    );

    await user.type(
      screen.getByLabelText(/city/i),
      "Bangalore"
    );

    await user.type(
      screen.getByLabelText(/state/i),
      "Karnataka"
    );

    await user.type(
      screen.getByLabelText(/pincode/i),
      "560001"
    );

    await user.click(
      screen.getByRole("button", {
        name: "Save User",
      })
    );

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:5003/api/Users",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: "Sandya",
          age: 25,
          city: "Bangalore",
          state: "Karnataka",
          pincode: "560001",
        }),
      }
    );

    expect(window.alert).toHaveBeenCalledWith(
      "User added successfully!"
    );
  });

  // --------------------------------------------------
  // 12. API failure
  // --------------------------------------------------

  it("should show error alert when API request fails", async () => {
    const user = userEvent.setup();

    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: false,
    } as Response);

    render(<UserAdd />);

    await user.type(
      screen.getByLabelText(/name/i),
      "Sandya"
    );

    await user.type(
      screen.getByLabelText(/age/i),
      "25"
    );

    await user.type(
      screen.getByLabelText(/city/i),
      "Bangalore"
    );

    await user.type(
      screen.getByLabelText(/state/i),
      "Karnataka"
    );

    await user.type(
      screen.getByLabelText(/pincode/i),
      "560001"
    );

    await user.click(
      screen.getByRole("button", {
        name: "Save User",
      })
    );

    await waitFor(() => {
      expect(window.alert).toHaveBeenCalledWith(
        "Unable to add user"
      );
    });
  });

  // --------------------------------------------------
  // 13. Saving button
  // --------------------------------------------------

  it("should show Saving while submitting", async () => {
    const user = userEvent.setup();

    let resolveFetch:
      | ((value: Response) => void)
      | undefined;

    const fetchPromise = new Promise<Response>(
      (resolve) => {
        resolveFetch = resolve;
      }
    );

    vi.spyOn(globalThis, "fetch").mockReturnValue(
      fetchPromise
    );

    render(<UserAdd />);

    await user.type(
      screen.getByLabelText(/name/i),
      "Sandya"
    );

    await user.type(
      screen.getByLabelText(/age/i),
      "25"
    );

    await user.type(
      screen.getByLabelText(/city/i),
      "Bangalore"
    );

    await user.type(
      screen.getByLabelText(/state/i),
      "Karnataka"
    );

    await user.type(
      screen.getByLabelText(/pincode/i),
      "560001"
    );

    await user.click(
      screen.getByRole("button", {
        name: "Save User",
      })
    );

    expect(
      screen.getByRole("button", {
        name: "Saving...",
      })
    ).toBeDisabled();

    resolveFetch?.({
      ok: true,
      json: async () => ({
        id: 1,
        name: "Sandya",
        age: 25,
        city: "Bangalore",
        state: "Karnataka",
        pincode: "560001",
      }),
    } as Response);
  });
});