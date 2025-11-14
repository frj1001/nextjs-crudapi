import books from "../../db";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = parseInt(id, 10) -1;
  const book = books[index];

  if (!book) {
    return Response.json({ error: "Book not found" }, { status: 404 });
  }

  return Response.json(book);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = parseInt(id, 10) - 1;

  if (!books[index]) {
    return new Response("Book not found", { status: 404 });
  }

  const updatedBook = await request.json();
  // Merge old and new data safely
  books[index] = { ...books[index], ...updatedBook };

  return Response.json(books[index]);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = parseInt(id, 10) - 1;

  if (!books[index]) {
    return new Response("Book not found", { status: 404 });
  }

  // Remove and return deleted book
  const deletedBook = books.splice(index, 1)[0];
  return Response.json(deletedBook);
}




