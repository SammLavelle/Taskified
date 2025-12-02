using FastEndpoints;
using Tasks.Events;
using Tasks.Models;

namespace Tasks.Services;

public class CreateTaskService
{
    private readonly TasksDbContext _dbContext;
    private readonly IEventBus _eventBus;

    public CreateTaskService(TasksDbContext dbContext, IEventBus eventBus)
    {
        _dbContext = dbContext;
        _eventBus = eventBus;
    }

    public async Task<TaskItem> CreateTaskAsync(string name, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(name))
            throw new ArgumentException("Task name is required");

        var task = new TaskItem
        {
            Name = name,
            IsCompleted = false,
        };

        _dbContext.Tasks.Add(task);
        await _dbContext.SaveChangesAsync(ct);

        await _eventBus.PublishAsync(new TaskCreatedEvent
        {
            TaskId = task.TaskId,
            Name = task.Name
        });

        return task;
    }
}