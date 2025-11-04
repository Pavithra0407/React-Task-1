// Import all images from the StudentImages folder
import student_1 from './StudentImages/student_1.jpg';
import student_2 from './StudentImages/student_2.jpg';
import student_3 from './StudentImages/student_3.jpg';
import student_4 from './StudentImages/student_4.jpg';
import student_5 from './StudentImages/student_5.jpg';
// import student_6 from './StudentImages/student_6.jpg';
// import student_7 from './StudentImages/student_7.jpg';
// import student_8 from './StudentImages/student_8.jpg';
// import student_9 from './StudentImages/student_9.jpg';
// import student_10 from './StudentImages/student_10.jpg';
// import student_11 from './StudentImages/student_11.jpg';
// import student_12 from './StudentImages/student_12.jpg';
// import student_13 from './StudentImages/student_13.jpg';
// import student_14 from './StudentImages/student_14.jpg';
// import student_15 from './StudentImages/student_15.jpg';
// import student_16 from './StudentImages/student_16.jpg';
// import student_17 from './StudentImages/student_17.jpg';
// import student_18 from './StudentImages/student_18.jpg';
// import student_19 from './StudentImages/student_19.jpg';
import student_20 from './StudentImages/student_20.jpg';


//  all images into an object
const StudentImages = {
    student_1,
    student_2,
    student_3,
    student_4,
    student_5,
    // student_6,
    // student_7,
    // student_8,
    // student_9,
    // student_10,
    // student_11,
    // student_12,
    // student_13,
    // student_14,
    // student_15,
    // student_16,
    // student_17,
    // student_18,
    // student_19,
    student_20,
};


// Student data - array of objects
const students = [
    { id: 1, student_image: StudentImages.student_1, student_name: 'Pavithra', company_name: 'Code99 IT Academy', role: 'Software Trainee' },
    { id: 2, student_image: StudentImages.student_2, student_name: 'Vijay', company_name: 'Zoho', role: 'Front End Developer' },
    { id: 3, student_image: StudentImages.student_3, student_name: 'Kumar', company_name: 'Amazon', role: 'React Developer' },
    { id: 4, student_image: StudentImages.student_4, student_name: 'Priya', company_name: 'Flipkart', role: 'UX Designer' },
    { id: 5, student_image: StudentImages.student_5, student_name: 'Arun', company_name: 'Shopee', role: 'UI Developer' },
    { id: 6, student_image: StudentImages.student_1, student_name: 'Meena', company_name: 'Myntra', role: 'Full Stack Developer' },
    { id: 7, student_image: StudentImages.student_1, student_name: 'Sakthi', company_name: 'TCS', role: 'Backend Developer' },
    { id: 8, student_image: StudentImages.student_1, student_name: 'Anu', company_name: 'HCL', role: 'QA Engineer' },
    { id: 9, student_image: StudentImages.student_1, student_name: 'Rahul', company_name: 'Google', role: 'Data Analyst' },
    { id: 10, student_image: StudentImages.student_1, student_name: 'Divya', company_name: 'Swiggy', role: 'UI Designer' },
    { id: 11, student_image: StudentImages.student_1, student_name: 'Ajay', company_name: 'Amazon', role: 'React Developer' },
    { id: 12, student_image: StudentImages.student_1, student_name: 'Nisha', company_name: 'Zoho', role: 'Frontend Intern' },
    { id: 13, student_image: StudentImages.student_1, student_name: 'Rahman', company_name: 'Paytm', role: 'Mobile Developer' },
    { id: 14, student_image: StudentImages.student_1, student_name: 'Gokul', company_name: 'Zoho', role: 'Frontend Developer' },
    { id: 15, student_image: StudentImages.student_1, student_name: 'Kavya', company_name: 'Flipkart', role: 'Product Designer' },
    { id: 16, student_image: StudentImages.student_1, student_name: 'Ravi', company_name: 'ShopClues', role: 'UI Developer' },
    { id: 17, student_image: StudentImages.student_1, student_name: 'Maya', company_name: 'Amazon', role: 'UX Researcher' },
    { id: 18, student_image: StudentImages.student_1, student_name: 'Suresh', company_name: 'Infosys', role: 'Front End Developer' },
    { id: 19, student_image: StudentImages.student_1, student_name: 'Latha', company_name: 'Capgemini', role: 'React Developer' },
    { id: 20, student_image: StudentImages.student_20, student_name: 'Dev', company_name: 'Freshworks', role: 'UI/UX Designer' },
];

export default students;
