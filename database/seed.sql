INSERT INTO content_sections (section_key, content_json) VALUES
('home', '{"location":"Karachi, Pakistan","introduction":"I work in technical project delivery and account management, with a background in software engineering. I coordinate requirements, client communication, and the teams building websites and digital products.","primary_label":"View projects","primary_link":"projects.html"}'),
('about', '{"opening":"I bring a software engineering background to the day-to-day work of managing client accounts and delivering digital projects.","biography":"I\\u0027m based in Karachi and hold a BSc in Information Technology from Middlesex University Dubai, graduating with First Class Honours.","profile_image":"imgs/Profile 2.jpg"}'),
('contact', '{"introduction":"Get in touch about technical project coordination, account management, or digital delivery opportunities.","whatsapp":"https://wa.me/923102882233","linkedin":"https://www.linkedin.com/in/ahmedabdullah-pm/","github":"https://github.com/Ahmed001abdullah"}'),
('projects', '{"introduction":"Four projects from my development journey: an Arduino prototype exploring sensing and movement, and web applications focused on tasks, weather, and movie browsing."}'),
('experience', '{"introduction":"My current role first, followed by earlier experience in project coordination, software engineering, and website contributions."}')
ON DUPLICATE KEY UPDATE content_json = VALUES(content_json);

INSERT INTO projects (title,summary,project_focus,category,image,image_alt,url,tags_json,sort_order) VALUES
('Human Following Car','My final-year university project: a four-wheel Arduino prototype designed to follow a person using proximity sensing and obstacle-aware behaviour.','Arduino programming, sensor-based decisions, and the relationship between software instructions and real-world movement.','hardware','imgs/Final year project.jpeg','Arduino human-following car final year project','',"[\"ARDUINO\",\"SENSORS\",\"C++\"]",1),
('To-Do App','A web application for keeping everyday tasks in one place.','JavaScript interactions and a clear frontend for task tracking.','web','imgs/ss to do list.png','To-Do application screenshot','https://ahmed001abdullah.github.io/To-Do-webapp/',"[\"FRONTEND\",\"JAVASCRIPT\"]",2),
('Weather Explorer','A city-based weather application that presents weather information in a lightweight interface.','Working with weather data through an API and presenting it in an understandable frontend.','web','imgs/ss Weather app.png','Weather application screenshot','https://ahmed001abdullah.github.io/Weather-page/',"[\"API\",\"FRONTEND\"]",3),
('Movie Discovery','A movie-browsing web application that brings movie information and descriptions into a single interface.','JavaScript, interface layout, and readable presentation of movie content.','web','imgs/Movie ss.png','Movie browser application screenshot','https://ahmed001abdullah.github.io/Movie-app/',"[\"UI\",\"JAVASCRIPT\"]",4);

INSERT INTO experiences (title,organization,date_range,summary,details_json,tags_json,sort_order) VALUES
('Account Manager','Majestic Blink Pvt Ltd','2025 — PRESENT','Manage client communication alongside digital project delivery, coordinating requirements and timelines across design, development, and QA.',"[\"Clarify client requirements and communicate them to the relevant teams.\",\"Coordinate delivery timelines, progress updates, and client feedback.\",\"Keep design, development, and QA work connected through the delivery process.\"]","[\"DELIVERY\",\"STAKEHOLDERS\",\"ACCOUNT MANAGEMENT\"]",1),
('Account Manager / Project Manager Trainee','Sleekhive Technologies Pvt Ltd','2024 — 2025','Moved into client accounts and project coordination, supporting website delivery from requirements through to handover.',"[\"Tracked milestones and coordinated client requirements with the delivery team.\",\"Supported change requests, feedback, and project handovers.\",\"Worked across client communication and internal team coordination.\"]","[\"PROJECT COORDINATION\",\"WEB DELIVERY\",\"CLIENT SUCCESS\"]",2),
('Junior Software Engineer','Millennium Systems & Consultant Pvt Ltd','2023','Worked on enterprise software and application support using C#, ASP.NET, and SQL Server.',"[\"Contributed to software work across application code and database systems.\",\"Supported applications and practical troubleshooting in an enterprise setting.\"]","[\"C# / ASP.NET\",\"SQL SERVER\",\"SUPPORT\"]",3),
('Web & Digital Contributor','Macrocosm Trade LLP','2020 — 2023','Contributed to the company\\u0027s digital presence through website improvements and customer-facing online content.',"[\"Supported website updates and improvements to the online experience.\",\"Contributed to content and digital presentation for customers.\"]","[\"WEB\",\"CONTENT\",\"DIGITAL\"]",4);

INSERT INTO skills (title,description,sort_order) VALUES
('Project & Delivery','Requirements gathering, milestone tracking, scope coordination, and QA handoffs across the software delivery lifecycle.',1),
('People & Process','Client communication, account management, progress reporting, and coordination across developers, designers, and QA.',2),
('Software engineering','HTML, CSS, and JavaScript for web interfaces; C#, ASP.NET, and SQL Server from enterprise software work.',3),
('Workflow & Design','Basecamp, Streak CRM, Google Workspace, Figma, and Git/GitHub.',4);

INSERT INTO education (qualification,institution,year,sort_order) VALUES
('BSc Information Technology','Middlesex University Dubai · First Class Honours','2023',1),
('Diploma in Software Engineering','Aptech Pakistan','',2);
