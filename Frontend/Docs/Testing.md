# Backend testing

## Test types

### Unit tests

- Tests small parts of the code in isolation
  e.g. a function which should add two numbers

### Integration tests

- Tests multiple parts working together
  e.g. api endpoint is calling a database and getting the correct response

### End-to-end tests

- test whole application

## How to - Unit testing

1. Create a test project - use xunit framework
2. add reference to api project to test project can see api project
3. write the the unit test >.<

### Unit test structure

**Arrange**
Set up what the test needs

**Act**
Run the code we want to test

**Assert**
Check the result

## Tools

### xunit

### shouldy

**Benefits**

- Improved test readablity
- Clearer fail messages

### moq

_Test only the logic of your code - isolating from eternal dependencie_

**Benefits**

- fast
- isolates logic

**Drawbacks**

- doesnt test EF core behaviour
- wont catch bugs in db interactions

_Use for unit tests_

### FakeItEasy

**basically the same as moq**

### In-Memeory Database

_Test logic & ef core behaviour without affecting real db_
e.g. Integration-style tests where you want to see how EF Core saves and retrieves entities
**Benefits**

- Tests actual EF Core mappings
- No need to set up a real database
  **Drawbacks**
- Slower than mocks

_use for integration tests_

### Fast endpoints
