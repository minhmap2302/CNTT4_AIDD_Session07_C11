import {useEffect, useState} from 'react';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00', repeatWeeks: '1'};

export default function BookingForm({initialRoomId}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({...empty, roomId: initialRoomId ? String(initialRoomId) : empty.roomId});
  const [message, setMessage] = useState('');
  const [hasConflicts, setHasConflicts] = useState(false);

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event, skipConflicts = false) => {
    event?.preventDefault();
    const response = await fetch('/api/bookings', {method: 'POST', body: JSON.stringify({...form, skipConflicts})});
    const result = await response.json();
    setMessage(response.ok ? `Đã đặt ${result.createdCount} buổi` : result.error);
    setHasConflicts(response.status === 409 && Array.isArray(result.busyDates));
  };

  return (
    <form onSubmit={(event) => submit(event)}>
      <label>Phòng <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label>Nội dung <input {...field('title')} /></label>
      <label>Ngày <input type="date" {...field('date')} /></label>
      <label>Từ <input type="time" {...field('startTime')} /></label>
      <label>Đến <input type="time" {...field('endTime')} /></label>
      <label>Lặp hằng tuần, số tuần (1 là không lặp) <input type="number" min="1" max="12" {...field('repeatWeeks')} /></label>
      <button>Đặt phòng</button>
      <p>{message}</p>
      {hasConflicts && <div><button type="button" onClick={() => submit(null, true)}>Đặt các tuần còn trống</button><button type="button" onClick={() => {setHasConflicts(false); setMessage('');}}>Thôi</button></div>}
    </form>
  );
}
