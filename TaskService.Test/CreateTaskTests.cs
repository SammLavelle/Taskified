using Microsoft.EntityFrameworkCore;
using Tasks;
using Tasks.Endpoints;

namespace TaskService.Test;

public class CreateTaskTests
{
    [Fact]
    public async Task ShouldCreateTaskRecordAndReturnTaskNameAndId()
    {
        //Arrange
        //In memory db so we can fake adding the tasks and receive the ID
        var options = new DbContextOptionsBuilder<TasksDbContext>()
            .UseInMemoryDatabase("TestDb")
            .Options;
        var dbContext = new TasksDbContext(options);
        
        var ep = Factory.Create<CreateTaskEndpoint>(dbContext);

        var taskName = "Test task";
        var request = new CreateTaskRequest
        {
            Name = taskName,
        };
            
        //Act
       await ep.HandleAsync(request, CancellationToken.None);
           
       //Assert
       ep.Response.ShouldNotBeNull();
       ep.Response.TaskId.ShouldBeGreaterThan(0);
       ep.Response.Name.ShouldBe(taskName);
       
       var savedTask = await dbContext.Tasks.FirstOrDefaultAsync(t => t.TaskId == ep.Response.TaskId);
       savedTask.ShouldNotBeNull();
       savedTask.Name.ShouldBe(taskName);
    }
}