const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJoYXJzaGFib21taW5lbmkzNUBnbWFpbC5jb20iLCJleHAiOjE3ODIzODExNzIsImlhdCI6MTc4MjM4MDI3MiwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImY2YjAxYWIyLWEwODQtNDQ1NS04N2EwLTM0NDUyODQyZDYyOCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImJvbW1pbmVuaSBoYXJzaGEgdmFyZGhpbmkiLCJzdWIiOiI5NmViNTdlOS01YjgwLTRhZTMtOGJkMi03MWZjOTAyYjE4OGEifSwiZW1haWwiOiJoYXJzaGFib21taW5lbmkzNUBnbWFpbC5jb20iLCJuYW1lIjoiYm9tbWluZW5pIGhhcnNoYSB2YXJkaGluaSIsInJvbGxObyI6IjIzYjAxYTQyMjAiLCJhY2Nlc3NDb2RlIjoiYWhYanZwIiwiY2xpZW50SUQiOiI5NmViNTdlOS01YjgwLTRhZTMtOGJkMi03MWZjOTAyYjE4OGEiLCJjbGllbnRTZWNyZXQiOiJXWVd2UVR0QXBFWGZabkFIIn0.3F5-jbRKPTjsYgB0vClCQ27yWuXcd_U6fkSsgxB8Id0";

export async function fetchNotifications() {
  try {
    const response = await fetch(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch notifications");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error:", error);

    return {
      notifications: [],
    };
  }
}