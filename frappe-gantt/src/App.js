import "./styles.css";
import { FrappeGantt } from "frappe-gantt-react";
import styled from "styled-components";
import { useState } from "react";
import moment from "moment";

const Root = styled.div`
  font-family: sans-serif;
  margin: 20px;
`;

const ConfigContainer = styled.div`
  background: #fff;
  border-radius: 2px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
  padding: 25px;
`;

const Option = styled.div`
  display: flex;
  align-items: center;
  margin-top: 20px;

  :first-of-type {
    margin: 0;
  }

  label {
    margin-right: 20px;
  }
`;

const GanttContainer = styled.div`
  margin-top: 25px;

  background: #fff;
  border-radius: 2px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
`;

const EmptyState = styled.div`
  background: #f7f7f7;
  color: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;

  h1,
  h2 {
    margin: 5px;
  }
`;

export default function App() {
  const [viewMode, setViewMode] = useState("Day");
  //const [tasks, setTasks] = useState([]);

  // const generateTasks = () => {
  //   const auxTasks = [];
  //   const maxProgress = 100;
  //   const minProgress = 0;

  //   for (let i = 0; i < 20; i++) {
  //     const randomStart = Math.floor(Math.random() * (20 - 0 + 1) + 0);
  //     const randomEnd = Math.floor(Math.random() * (20 - 0 + 1) + 0);
  //     const startDate = moment().add(randomStart, "days").format("YYYY-MM-DD");
  //     const endDate = moment(startDate)
  //       .add(randomEnd, "days")
  //       .format("YYYY-MM-DD");
  //     const progress = Math.floor(
  //       Math.random() * (maxProgress - minProgress + 1) + minProgress
  //     );

  //     auxTasks.push({
  //       id: `task_${i + 1}`,
  //       name: `Task ${i + 1}`,
  //       start: startDate,
  //       end: endDate,
  //       progress: progress
  //     });
  //   }

  //   console.log(auxTasks);
  //   setTasks(auxTasks);
  // };

  const tasks = [
    {
      id: "Task 1",
      name: "Redesign website",
      start: "2021-12-28",
      end: "2021-12-31",
      progress: 20,
      custom_class: "bar-milestone" // optional
    },
    {
      id: "Task 2",
      name: "do something else",
      start: "2021-11-01",
      end: "2021-11-15",
      progress: 80
    }
  ];

  const mode = {
    header_height: 50,
    column_width: 30,
    step: 24,
    view_modes: ["Quarter Day", "Half Day", "Day", "Week", "Month"],
    bar_height: 20,
    bar_corner_radius: 3,
    arrow_curve: 5,
    padding: 18,
    view_mode: "Month",
    date_format: "YYYY-MM-DD",
    custom_popup_html: function (task) {
      // the task object will contain the updated
      // dates and progress value
      const end_date = task._end.format("MMM D");
      return `
      <div class="details-container">
        <h5>${task.name}</h5>
        <p>Expected to finish by ${end_date}</p>
        <p>${task.progress}% completed!</p>
      </div>
      `;
    }
  };

  return (
    <Root>
      <h1>This is the working Branch Frappe Gantt</h1>

      <ConfigContainer>
        <Option>
          <label>View Mode</label>
          <select
            onChange={(o) => {
              setViewMode(o.target.value);
            }}
            value={viewMode}
          >
            <option value="Quarter Day">Quarter Day</option>
            <option value="Half Day">Half Day</option>
            <option value="Day">Day</option>
            <option value="Week">Week</option>
            <option value="Month">Month</option>
          </select>
        </Option>
        <Option>
          <button onClick={() => generateTasks()}>Generate</button>
        </Option>
      </ConfigContainer>

      <GanttContainer>
        {tasks.length > 0 ? (
          <FrappeGantt
            customPopupHTML={() => {
              return <div>test</div>;
            }}
            tasks={tasks}
            viewMode={viewMode}
            onClick={(task) => console.log(task)}
            onDateChange={(task, start, end) => console.log(task, start, end)}
            onProgressChange={(task, progress) => console.log(task, progress)}
            onTasksChange={(tasks) => console.log(tasks)}
          />
        ) : (
          <EmptyState>
            <h1>No data available</h1>
            <h3>Generate some tasks</h3>
          </EmptyState>
        )}
      </GanttContainer>
    </Root>
  );
}
