export type Student = {
  id: string
  studentId: string
  name: string
  dob: string
  bloodGroup: string
  gender: string
  college: string
  course: string
  year: number
  email: string
  mobile: string
  parentName: string
  guardianName: string
  emergencyContact: string
  room: string
  bed: string
  admissionDate: string
  status: string
  rentStatus: string
  attendanceStatus: string
  medicalNotes: string
}

export type Room = {
  number: string
  floor: number
  wing: string
  type: string
  ac: boolean
  capacity: number
  occupiedBeds: number
  cleaningStatus: string
  maintenanceStatus: string
}

export type Payment = {
  id: string
  studentId: string
  studentName: string
  room: string
  month: string
  amount: number
  status: string
}

export type Visitor = {
  id: string
  name: string
  studentName: string
  relation: string
  phone: string
  purpose: string
  checkIn: string
  checkOut: string
  status: string
}

export type Complaint = {
  id: string
  studentName: string
  room: string
  type: string
  priority: string
  assignedStaff: string
  status: string
  createdAt: string
}

export type AttendanceRecord = {
  id: string
  studentId: string
  studentName: string
  room: string
  date: string
  time: string
  status: string
  remark: string
}

export type Admission = {
  id: string
  studentName: string
  college: string
  course: string
  status: string
  requestedRoom: string
  requestedBed: string
  createdAt: string
}

export type StaffMember = {
  id: string
  name: string
  role: string
  phone: string
  shift: string
  assignedRooms: string
  attendance: string
}

export type Announcement = {
  id: string
  title: string
  category: string
  status: string
  publishedAt: string
}

export type Meal = {
  id: string
  day: string
  mealType: string
  menu: string
  status: string
}

const colleges = ['St. Xavier College', 'City Central College', 'National Institute of Science', 'Tech University']
const courses = ['B.Com', 'B.Sc', 'BCA', 'BA', 'B.Tech']
const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-']
const genders = ['Female', 'Male']
const statuses = ['Active', 'Left', 'On Leave']
const rentStatuses = ['Paid', 'Pending', 'Overdue']
const attendanceStatuses = ['Present', 'Absent', 'Leave', 'Late']
const roomTypes = ['Deluxe', 'Standard', 'Premium']
const cleaningStatuses = ['Clean', 'Needs Cleaning', 'In Progress']
const maintenanceStatuses = ['OK', 'Requested', 'In Progress']
const complaintTypes = ['Plumbing', 'Electrical', 'Furniture', 'Cleaning']
const priorities = ['Low', 'Medium', 'High', 'Emergency']
const visitorPurposes = ['Family Visit', 'Delivery', 'Inspection', 'Emergency']
const actions = ['Pending', 'Approved', 'Rejected', 'Cancelled']
const mealTypes = ['Breakfast', 'Lunch', 'Snacks', 'Dinner']

function rand<T>(arr: T[]) { return arr[Math.floor(Math.random() * arr.length)] }
function phone() { return '9' + Math.floor(100000000 + Math.random() * 899999999).toString() }
function dateOffset(days: number) { const d = new Date(); d.setDate(d.getDate() + days); return d.toISOString().split('T')[0] }
function timeOffset(baseHour: number) { return `${baseHour}:${Math.random() > 0.5 ? '10' : '45'} ${baseHour >= 12 ? 'PM' : 'AM'}` }

export const students: Student[] = Array.from({ length: 250 }).map((_, i) => {
  const room = `R${(i % 80) + 1}`
  const bed = `B${(i % 4) + 1}`
  const status = i % 20 === 0 ? 'Left' : i % 16 === 0 ? 'On Leave' : 'Active'
  return {
    id: String(i + 1),
    studentId: `S${1100 + i}`,
    name: `Student ${i + 1}`,
    dob: `200${Math.floor(Math.random() * 3) + 1}-${String(Math.ceil(Math.random() * 12)).padStart(2, '0')}-${String(Math.ceil(Math.random() * 28)).padStart(2, '0')}`,
    bloodGroup: rand(bloodGroups),
    gender: rand(genders),
    college: rand(colleges),
    course: rand(courses),
    year: Math.ceil(Math.random() * 4),
    email: `student${i + 1}@hostelmail.com`,
    mobile: phone(),
    parentName: `Parent ${i + 1}`,
    guardianName: `Guardian ${i + 1}`,
    emergencyContact: phone(),
    room,
    bed,
    admissionDate: dateOffset(-Math.floor(Math.random() * 120)),
    status,
    rentStatus: rand(rentStatuses),
    attendanceStatus: rand(attendanceStatuses),
    medicalNotes: i % 10 === 0 ? 'Requires medical checkup' : 'None'
  }
})

export const rooms: Room[] = Array.from({ length: 80 }).map((_, i) => {
  const occupiedBeds = Math.floor(Math.random() * 5)
  return {
    number: `R${i + 1}`,
    floor: Math.ceil((i + 1) / 20),
    wing: i % 2 === 0 ? 'East' : 'West',
    type: rand(roomTypes),
    ac: i % 3 === 0,
    capacity: 4,
    occupiedBeds,
    cleaningStatus: rand(cleaningStatuses),
    maintenanceStatus: rand(maintenanceStatuses)
  }
})

export const payments: Payment[] = Array.from({ length: 120 }).map((_, i) => ({
  id: String(i + 1),
  studentId: `S${1100 + (i % 250)}`,
  studentName: `Student ${(i % 250) + 1}`,
  room: `R${(i % 80) + 1}`,
  month: `2024-${String((i % 12) + 1).padStart(2, '0')}`,
  amount: 2500 + (i % 5) * 250,
  status: i % 7 === 0 ? 'Overdue' : i % 5 === 0 ? 'Pending' : 'Paid'
}))

export const visitors: Visitor[] = Array.from({ length: 100 }).map((_, i) => ({
  id: String(i + 1),
  name: `Visitor ${i + 1}`,
  studentName: `Student ${(i % 250) + 1}`,
  relation: i % 3 === 0 ? 'Mother' : i % 3 === 1 ? 'Father' : 'Sibling',
  phone: phone(),
  purpose: rand(visitorPurposes),
  checkIn: timeOffset(9 + (i % 6)),
  checkOut: timeOffset(12 + (i % 5)),
  status: i % 3 === 0 ? 'Checked In' : 'Checked Out'
}))

export const complaints: Complaint[] = Array.from({ length: 50 }).map((_, i) => ({
  id: String(i + 1),
  studentName: `Student ${(i % 250) + 1}`,
  room: `R${(i % 80) + 1}`,
  type: rand(complaintTypes),
  priority: rand(priorities),
  assignedStaff: `Staff ${((i % 25) + 1)}`,
  status: i % 4 === 0 ? 'Pending' : i % 4 === 1 ? 'Assigned' : i % 4 === 2 ? 'In Progress' : 'Resolved',
  createdAt: dateOffset(-Math.floor(Math.random() * 15))
}))

export type MaintenanceRequest = {
  id: string
  room: string
  issue: string
  priority: string
  requestedBy: string
  assignedStaff: string
  status: string
  createdAt: string
  updatedAt: string
}

export const maintenanceRequests: MaintenanceRequest[] = Array.from({ length: 35 }).map((_, i) => ({
  id: String(i + 1),
  room: `R${(i % 80) + 1}`,
  issue: rand(['Leaking tap', 'Broken fan', 'Door lock', 'Light bulb', 'Pipe burst']),
  priority: rand(priorities),
  requestedBy: `Student ${(i % 250) + 1}`,
  assignedStaff: `Staff ${((i % 25) + 1)}`,
  status: i % 4 === 0 ? 'Pending' : i % 4 === 1 ? 'Assigned' : i % 4 === 2 ? 'In Progress' : 'Completed',
  createdAt: dateOffset(-Math.floor(Math.random() * 12)),
  updatedAt: dateOffset(-Math.floor(Math.random() * 2))
}))

export const attendanceRecords: AttendanceRecord[] = Array.from({ length: 300 }).map((_, i) => ({
  id: String(i + 1),
  studentId: `S${1100 + (i % 250)}`,
  studentName: `Student ${(i % 250) + 1}`,
  room: `R${(i % 80) + 1}`,
  date: dateOffset(-Math.floor(Math.random() * 30)),
  time: timeOffset(8 + (i % 5)),
  status: rand(['Present', 'Absent', 'Leave', 'Medical Leave', 'Late Entry']),
  remark: i % 4 === 0 ? 'Sick Leave' : i % 3 === 0 ? 'Late arrival' : 'On time'
}))

export const admissions: Admission[] = Array.from({ length: 40 }).map((_, i) => ({
  id: String(i + 1),
  studentName: `Student ${251 + i}`,
  college: rand(colleges),
  course: rand(courses),
  status: rand(actions),
  requestedRoom: `R${(i % 80) + 1}`,
  requestedBed: `B${(i % 4) + 1}`,
  createdAt: dateOffset(-Math.floor(Math.random() * 8))
}))

export const staffMembers: StaffMember[] = Array.from({ length: 25 }).map((_, i) => ({
  id: i + 1,
  name: `Staff ${i + 1}`,
  role: i % 3 === 0 ? 'Warden' : i % 3 === 1 ? 'Cleaner' : 'Cook',
  phone: phone(),
  shift: i % 2 === 0 ? 'Morning' : 'Evening',
  assignedRooms: `R${(i % 80) + 1}, R${((i + 1) % 80) + 1}`,
  attendance: i % 5 === 0 ? 'Absent' : 'Present'
}))

export const announcements: Announcement[] = Array.from({ length: 20 }).map((_, i) => ({
  id: String(i + 1),
  title: `${rand(['Important', 'Emergency', 'Holiday', 'Maintenance'])} Notice ${i + 1}`,
  category: rand(['General', 'Emergency', 'Event']),
  status: rand(['Pinned', 'Active', 'Archived']),
  publishedAt: dateOffset(-Math.floor(Math.random() * 10))
}))

export const meals: Meal[] = Array.from({ length: 24 }).map((_, i) => ({
  id: String(i + 1),
  day: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][Math.floor(i / 4)],
  mealType: mealTypes[i % 4],
  menu: `${rand(['Rice', 'Chapati', 'Noodles', 'Curry', 'Sandwich'])} with ${rand(['Salad', 'Soup', 'Dessert'])}`,
  status: 'Published'
}))
