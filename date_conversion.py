from datetime import datetime


def string_to_datetime(date_text: str, date_format: str = "%Y-%m-%d") -> datetime:
    """Convert a date string to a datetime using the supplied format."""
    return datetime.strptime(date_text.strip(), date_format)


if __name__ == "__main__":
    value = input("Enter a date (YYYY-MM-DD): ")
    try:
        converted = string_to_datetime(value)
        print(converted)
    except ValueError:
        print("Invalid date. Please use YYYY-MM-DD.")