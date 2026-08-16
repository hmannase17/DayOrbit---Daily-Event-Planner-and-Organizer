import { useState } from 'react';
import '../../App.css';
import '../Tasks/Tasks.css';
import tasksArray from '../../data/tasks';

export function Tasks() {
  const [tasksArr , setTasksArr] = useState(tasksArray);
  const [addTaskForm , setAddTaskForm] = useState(false);
  const [title ,setTitle] = useState('');
  
  return (
    <div className="tasks">
      {addTaskForm ? <AddTaskFormComponent addTaskForm={addTaskForm} setAddTaskForm={setAddTaskForm} title={title} setTitle={setTitle}/> :
        <>
          <Form addTaskForm={addTaskForm} setAddTaskForm={setAddTaskForm} setTitle={setTitle}/>
          
          <div className='taskcards-div'>
            <Taskheader />
            <Taskscards tasksArr={tasksArr} setTasksArr={setTasksArr}/>
          </div>
        </>
      }
    </div>
  );
}

function Form({addTaskForm , setAddTaskForm, setTitle}){
  function onSubmitHandler(e){
    e.preventDefault();
    
    const newTitle = e.target[0].value;
    if(newTitle === '') return;
    setTitle(newTitle);
    setAddTaskForm((addTaskForm) => !addTaskForm);
  }
  
  return <form className="form" onSubmit={(e) => onSubmitHandler(e)}>
          <input type="text" placeholder='Enter your task here'></input>
          <button type="submit" className="submit">Add</button>
        </form>
}

function Taskheader(){
  return (
    // TODO: add a wrapping mechanism and scroll
    <div className='tasks-header'>
      <div className='categories'>
        <span>All</span>
        <span>Category 1</span>
        <span>Category 2</span>
        <span>Category 3</span>
      </div>

      <div className='view'>
        <span>small</span>
        <span>medium</span>
        <span>large</span>
      </div>
    </div>
  );
}

function Taskscards({tasksArr , setTasksArr}){
  return (
    <div className='taskscards'>
      {tasksArr.map((elem) => <TaskSlide elem={elem} key={elem.id}/>)}
    </div>
  );
}

function TaskSlide({elem}){
  const [expanded, setExpanded] = useState(false);

  function onClickHandler(){
    setExpanded((expanded) => !expanded);
  }

  function editButtonHandler(e){
    console.log(elem.id);
    // TODO: edit the task from here
  }

  return(
    <div className='tasks-slide-wrapper'>
      <div className='tasks-slide'>
        <input type="checkbox" />
        <p onClick={onClickHandler}>{elem.title}</p>
        <span>{elem.priority}</span>
        <span>repetition</span>
        <button type="button">delay</button>
      </div>    

      {expanded ? 
        <div className='tasks-description-div'>
          <p><span>Description: </span>{elem.description}</p>
          <p><span>Created At: </span>{elem.createdAt}</p>
          <p><span>Next revision date: </span>{elem.nextRevisionDate}   </p>
          <button className='edit' onClick={(e) => editButtonHandler(e)}>Edit</button>
        </div> : <></>}
      </div>
  );
}

function AddTaskFormComponent({ addTaskForm, setAddTaskForm, title, setTitle }) {
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('medium');
  const [repetition, setRepetition] = useState('once');
  const [errors, setErrors] = useState({});

  function onClickHandler(e) {
    e.preventDefault();
    setAddTaskForm((addTaskForm) => !addTaskForm);
  }

  function validate() {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    if (!category.trim()) newErrors.category = 'Category is required';
    return newErrors;
  }

  function onSubmitHandler(e) {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      priority,
      repetition,
      createdAt: new Date().toLocaleDateString(),
    };

    console.log('Task ready to save:', newTask);
    // TODO: push newTask into tasksArr via setTasksArr, then close form
    // push in DB
  }

  return (
      <form className="addTaskForm" onSubmit={onSubmitHandler} noValidate>
        <div className="addTaskForm-header">
          <h3>New Task</h3>
          <button type="button" className="addTaskForm-close" onClick={onClickHandler}>
            ✕
          </button>
        </div>

        <div className="form-field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={errors.title ? 'input-error' : ''}
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={errors.description ? 'input-error' : ''}
            rows={3}
          />
          {errors.description && <span className="field-error">{errors.description}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="category">Category</label>
          <input
            id="category"
            type="text"
            placeholder="Enter category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={errors.category ? 'input-error' : ''}
          />
          {errors.category && <span className="field-error">{errors.category}</span>}
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="priority">Priority</label>
            <select id="priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="repetition">Repetition</label>
            <select id="repetition" value={repetition} onChange={(e) => setRepetition(e.target.value)}>
              <option value="once">Once</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="biweekly">Biweekly</option>
              <option value="monthly">Monthly</option>
              <option value="monthly-date">On this date every month</option>
              <option value="bimonthly">Once per two months</option>
              <option value="quarterly">Quarterly</option>
              <option value="halfyearly">Half-yearly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="secondary" onClick={onClickHandler}>
            Cancel
          </button>
          <button type="submit" className="addTaskForm-submit">
            Add Task
          </button>
        </div>
      </form>
  );
}