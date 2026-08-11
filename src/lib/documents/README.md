# Document Processing Boundary

The document layer will validate uploaded file type and size, extract text from
PDF input, and pass only the extracted text to the AI contract layer.

The first implementation must define retention and deletion behavior for raw
CV files before accepting production traffic.
