// import { useEffect, useState } from 'react';
// import { getUsers, getCourses, createUser } from '../api/api';

// export default function Users() {
//   const [users, setUsers] = useState([]);
//   const [courses, setCourses] = useState([]);

//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [courseId, setCourseId] = useState('');

//   useEffect(() => {
//     loadData();
//   }, []);

//   async function loadData() {
//     setUsers(await getUsers());
//     setCourses(await getCourses());
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     await createUser({ name, email, course: courseId });
//     setName('');
//     setEmail('');
//     setCourseId('');
//     loadData();
//   }

//   return (
//     <div>
//       <h2>Users</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           placeholder="User name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />

//         <input
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <select
//           value={courseId}
//           onChange={(e) => setCourseId(e.target.value)}
//         >
//           <option value="">Select course</option>
//           {courses.map((course) => (
//             <option key={course._id} value={course._id}>
//               {course.name}
//             </option>
//           ))}
//         </select>

//         <button>Add User</button>
//       </form>

//       <ul>
//         {users.map((user) => (
//           <li key={user._id}>
//             {user.name} – {user.email}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
import { useEffect, useState } from 'react';
import { getUsers, getCourses, createUser } from '../api/api';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [courseId, setCourseId] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const usersData = await getUsers();
      const coursesData = await getCourses();

      setUsers(Array.isArray(usersData) ? usersData : []);
      // אם API מחזיר אובייקט עם שדה courses, השתמש בו
      setCourses(Array.isArray(coursesData) ? coursesData : (coursesData?.courses || []));
    } catch (err) {
      console.error("Error loading data:", err);
      setUsers([]);
      setCourses([]);
      setError('Failed to load data from server.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await createUser({ name, email, course: courseId });
      setName('');
      setEmail('');
      setCourseId('');
      loadData();
    } catch (err) {
      console.error("Error creating user:", err);
      setError('Failed to create user.');
    }
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h2>Users</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="User name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <select
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
        >
          <option value="">Select course</option>
          {(courses || []).map((course) => (
            <option key={course._id} value={course._id}>
              {course.name}
            </option>
          ))}
        </select>

        <button>Add User</button>
      </form>

      <ul>
        {(users || []).map((user) => (
          <li key={user._id}>
            {user.name} – {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
