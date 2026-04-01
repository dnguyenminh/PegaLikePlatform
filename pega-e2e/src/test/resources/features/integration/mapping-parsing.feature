# language: vi
@api @integration
Tính năng: Mapping và Parsing — JSON, XML, CSV
  Là một BPM Platform
  Tôi muốn map và parse dữ liệu giữa các format

  Tình huống: JSON Mapping round-trip (clipboard → JSON → clipboard)
    Cho clipboard có data Customer.Name = "Test", Customer.Age = 30
    Khi tôi map clipboard sang JSON rồi parse JSON về clipboard
    Thì data trả về tương đương data ban đầu

  Tình huống: Parse CSV file thành PageList
    Cho có CSV content "Name,Age\nAlice,30\nBob,25"
    Khi tôi parse CSV với delimiter ","
    Thì kết quả là PageList với 2 items
    Và item 1 có Name = "Alice"

  Tình huống: Parse XML thành clipboard page
    Cho có XML content "<customer><name>Test</name></customer>"
    Khi tôi parse XML với mapping xpath
    Thì clipboard có property ".Customer.Name" = "Test"
