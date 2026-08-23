const subjectData = {
  networking: {
    title: "Data Communication & Networking 4",
    shortTitle: "Networking 4",
    subtitle: "Network essentials, architectures, and troubleshooting.",
    terms: [
      [
        "ACL",
        "A set of rules used to permit or block network traffic. It can prevent outside clients from accessing a web server.",
      ],
      [
        "PaaS",
        "A cloud service that provides a platform and tools for developers to create, test, and deliver applications over the Internet.",
      ],
      [
        "M2M",
        "Communication between machines or devices without direct human involvement.",
      ],
      [
        "Contact the Administrator of the External System",
        "The next troubleshooting step when the problem is outside the organization's control is to contact the administrator responsible for the external system.",
      ],
      [
        "Cable Tester",
        "A network troubleshooting tool used to test network cables and identify problems such as breaks or faults.",
      ],
      [
        "Fog Computing",
        "A type of computing that places services and processing closer to where they are used, such as at the network edge or near end devices.",
      ],
      [
        "Significant Data Exchanges Between Virtual Servers",
        "In a virtualized data center, virtual servers communicate heavily with one another, creating significant server-to-server network traffic.",
      ],
      [
        "99%",
        "A commonly cited Cisco Internet of Everything figure stating that more than 99% of physical things were still not connected to the Internet.",
      ],
      [
        "Spine-Leaf Topology",
        "A network architecture where leaf switches connect to spine switches, while leaf switches do not directly connect to one another.",
      ],
      [
        "Divide-and-Conquer",
        "A troubleshooting approach that divides a problem into sections and compares information to locate the fault.",
      ],
      [
        "OpenFlow",
        "A network traffic management technology and communication protocol used in Software-Defined Networking (SDN) to allow an SDN controller to manage network devices and control traffic flow.",
      ],
      [
        "50 Billion",
        "The number of things predicted to be interconnected on the Internet by 2020, referring to IoT growth.",
      ],
      [
        "SDN Controller Routes the Data Flow First",
        "In SDN, the SDN controller makes the initial routing decision, while the data plane uses the policies or flow rules to forward or permit the traffic.",
      ],
      [
        "Data Plane",
        "The part of a network device responsible for forwarding data packets through the network. It uses Layer 2 and Layer 3 forwarding information to create and use data paths.",
      ],
      [
        "IP SLA",
        "A Cisco feature that sends simulated or test traffic across a network and measures performance, such as connectivity, delay, and response time, between network locations.",
      ],
      [
        "Same Time Each Day Over a Set Period",
        "A network performance baseline should be measured at consistent times over typical working days to identify normal traffic patterns and network performance.",
      ],
      [
        "nslookup",
        "A network command used to query DNS and determine the IP address associated with a hostname.",
      ],
      [
        "Physical Topology",
        "How computers, hosts, switches, routers, and other network devices are physically connected.",
      ],
      [
        "show tech-support",
        "A Cisco IOS command that runs multiple show commands and collects detailed information used for network troubleshooting.",
      ],
      [
        "More Detail Is Required",
        "When troubleshooting, the technician needs additional information before creating a complete problem description and determining the appropriate solution.",
      ],
      [
        "East-West Traffic",
        "Network traffic that involves data exchanges between virtual servers within a data center.",
      ],
      [
        "Probe the Server for an Email Service",
        "The command telnet www.cisco.com 25 tests whether the server is reachable on TCP port 25, which is commonly used for SMTP email services.",
      ],
      [
        "Data Plane",
        "The part of a traditional network device that performs Layer 2 and Layer 3 packet forwarding and creates data paths through the network.",
      ],
      [
        "Significant Data Exchanges Between Virtual Servers",
        "In a virtualized data center, there is significant communication and data exchange between virtual servers, unlike the traditional client-server model where most traffic is between clients and servers.",
      ],
      [
        "Show IP SLA Configuration Command",
        "The show ip sla configuration operation-number command displays configuration values, including default settings, for a specific IP SLA operation.",
      ],
      [
        "Improving Internet Connections",
        "Improving Internet connectivity and infrastructure is one of the challenges associated with the rapid growth of the Internet of Things (IoT).",
      ],
      [
        "Internet of Things (IoT)",
        "The IoT refers to a network of billions of physical objects that can be accessed through the Internet as more devices become connected.",
      ],
      [
        "OSI Reference Model",
        "A model describing how information moves from an application on one computer through a network to another application.",
      ],
      [
        "IoT Security",
        "Securing new devices with varying levels of security is one of the challenges associated with the rapid growth of IoT.",
      ],
      [
        "IoT Integration",
        "Integrating new IoT devices into existing networks is one of the challenges associated with the rapid growth of IoT.",
      ],
      [
        "Routing Table Commands",
        "show ip route and show ipv6 route display routing tables and learned routes.",
      ],
      [
        "Interface Status Commands",
        "show ip interface brief and show ipv6 interface brief display interface status and IP addresses.",
      ],
      [
        "IoT Device Processing",
        "Increasing the processing power of computers and devices can help support the growing demands of IoT applications and connected devices.",
      ],
      [
        "Routing Protocols",
        "Developing better routing protocols for new devices can help support communication and connectivity as the number of IoT devices increases.",
      ],
      [
        "Software-Defined Networking",
        "SDN is a network architecture developed to virtualize and centrally manage network resources.",
      ],
      [
        "Cloud Computing and Virtualization",
        "Cloud computing and virtualization are related technologies that can work together to provide flexible and efficient computing resources.",
      ],
      [
        "IoT Vendor Integration",
        "Integrating many devices from different vendors with custom applications is one of the challenges associated with the rapid growth of IoT.",
      ],
      [
        "Show CDP Neighbors Detail",
        "The show cdp neighbors detail command is used to obtain detailed information about directly connected Cisco neighbor devices.",
      ],
      [
        "IoT Vendor Integration",
        "Integrating many devices from different vendors with custom applications is one of the challenges associated with the rapid growth of IoT.",
      ],
      [
        "Cable Testers",
        "Specialized, handheld devices designed for testing various types of data communication cabling.",
      ],
      [
        "Cisco UCS",
        "A purpose-built hardware solution for integrating cloud computing and data center management.",
      ],
      [
        "APIC (Application Policy Infrastructure Controller)",
        "The brains of the Cisco ACI architecture that centrally manages and controls the ACI fabric.",
      ],
      [
        "Control Plane",
        "Typically regarded as the brains of a network device because it makes decisions about how traffic should be handled.",
      ],
      [
        "Hypervisor",
        "Software that creates and runs virtual machine (VM) instances and can be installed directly on hardware or run as an application on an operating system.",
      ],
      [
        "Logical Topology",
        "Illustrates how devices are logically connected to a network and how data is transferred between devices.",
      ],
      [
        "Data Plane",
        "Also called the forwarding plane, this plane is typically the switch fabric that connects the various network ports on a device.",
      ],
      [
        "Physical Layer",
        "The OSI layer that transmits bits from one computer to another and regulates the transmission of a stream of bits over the physical medium.",
      ],
      [
        "Network Diagrams",
        "Diagrams that keep track of the location, function, and status of devices on the network.",
      ],
      [
        "SDN (Software-Defined Networking)",
        "A network architecture that virtualizes the network and separates network control from data forwarding.",
      ],
      [
        "Controller-Based SDN",
        "A type of SDN that uses a centralized controller with knowledge of all devices in the network.",
      ],
      [
        "ACI Fabric",
        "A collection of endpoint groups (EPGs), their connections, and the policies that define those connections.",
      ],
      [
        "Leaf Switches",
        "Switches that provide an application-aware switching fabric and work with an APIC to manage the virtual and physical network infrastructure.",
      ],
      [
        "Physical Topology",
        "Shows the physical layout and actual connections of devices on a network.",
      ],
    ],
  },
  oracle: {
    title: "Advance Database",
    shortTitle: "Advance Database",
    subtitle: "Recovery, redo logs, flashback, and memory structures.",
    terms: [
      [
        "RMAN command output",
        "Interactive output displayed at the RMAN prompt showing results and messages generated by RMAN commands.",
      ],
      [
        "Unused",
        "This is the interactive output displayed when commands are executed at the RMAN> prompt. It shows the results and messages generated by RMAN commands.",
      ],
      [
        "Validation",
        "Checks database blocks for corruption to verify whether data or backup blocks are valid and usable.",
      ],
      [
        "Encryption",
        "Uses an encryption algorithm to secure data. It may be transparent, password protected, or both. Encryption is CPU-intensive.",
      ],
      [
        "CREATE RESTORE POINT good_for_now PRESERVE;",
        "Creates a restore point for the current time or SCN. The PRESERVE option keeps the restore point available for recovery.",
      ],
      [
        "V$DATABASE",
        "An Oracle view containing database information, including the current System Change Number (SCN).",
      ],
      [
        "Reopen the database with STARTUP MOUNT",
        "STARTUP MOUNT starts and mounts the database rather than reopening an already mounted database.",
      ],
      [
        "SELECT DBID FROM V$DATABASE;",
        "A SQL statement that retrieves the Database Identifier (DBID) from the V$DATABASE view.",
      ],
      [
        "$ RMAN TARGET",
        "Connects RMAN to the target database without requiring a recovery catalog.",
      ],
      [
        "Active",
        "An active redo log group is needed for instance recovery because its redo information may still be required.",
      ],
      [
        "Inactive",
        "An inactive redo log group is not needed for instance recovery. It may be used for media recovery and may or may not have been archived.",
      ],
      [
        "Clearing",
        "This status indicates that the redo log is being cleared using ALTER DATABASE CLEAR LOGFILE.",
      ],
      [
        "Unused",
        "This status means that the redo log group has not yet been used.",
      ],
      [
        "Active",
        "An active log group is needed for instance recovery, although Oracle is not currently writing to that particular log group.",
      ],
      [
        "Clearing",
        "The redo log is being cleared. After it is cleared, its status changes to UNUSED.",
      ],
      [
        "None of the above",
        "The choices provided do not contain the proper command for terminating backup mode for the users tablespace.",
      ],
      [
        "System Change Number",
        "SCN stands for System Change Number. Oracle uses SCNs to identify points in the database's transaction and recovery history.",
      ],
      [
        "ALTER DATABASE OPEN RESETLOGS;",
        "Opens the database with RESETLOGS after an incomplete recovery and starts a new redo log sequence.",
      ],
      [
        "RECOVER DATABASE;",
        "Recovers the database by applying the required redo information.",
      ],
      ["MAXPIECESIZE", "Specifies the maximum size of an RMAN backup piece."],
      ["RATE", "The number of bytes per second read by RMAN on a channel."],
      [
        "MAXOPENFILES",
        "The maximum number of input files an RMAN channel can have open at one time.",
      ],
      [
        "FILESPERSET",
        "The maximum number of files that can be included in a backup set.",
      ],
      [
        "Backup duration",
        "The amount of time needed to complete a backup. Backup settings can affect how quickly the backup is completed.",
      ],
      [
        "LONG_WAIT_TIME_TOTAL",
        "The total time taken while waiting for I/O completion during blocking waits.",
      ],
      ["IO_COUNTS", "The number of I/O operations performed on a file."],
      ["COMMIT_TIMESTAMP", "The timestamp when the transaction was committed."],
      [
        "SHORT_WAIT_TIME_TOTAL",
        "The total time taken for nonblocking polling while waiting for I/O completion.",
      ],
      [
        "LONG_WAITS",
        "The number of times the backup or restore process had to wait for the operating system to complete an I/O operation.",
      ],
      [
        "Recycle bin",
        "A data dictionary feature that keeps track of dropped database objects.",
      ],
      [
        "Flashback Version Query",
        "Uses undo data to provide information about different versions of a row over time.",
      ],
      [
        "VERSIONS_STARTSCN/TIME",
        "The starting SCN or timestamp when a particular row version became valid.",
      ],
      [
        "VERSIONS_XID",
        "The transaction ID of the transaction that created a particular row version.",
      ],
      [
        "VERSIONS_ENDSCN/TIME",
        "The ending SCN or timestamp when the row version was no longer valid. A NULL value can indicate that the row version is still current or that the row was deleted.",
      ],
      [
        "VERSIONS_OPERATION",
        "Identifies the operation performed on a row: I = Insert, D = Delete, U = Update.",
      ],
      ["XID", "XID represents the transaction ID number."],
      [
        "START_SCN",
        "The SCN associated with the first DML operation in the transaction.",
      ],
      ["COMMIT_SCN", "The SCN when the transaction was committed."],
      [
        "START_TIMESTAMP",
        "The timestamp of the first DML operation in the transaction.",
      ],
      [
        "TABLE_OWNER",
        "The owner of the table that was changed by a DML operation.",
      ],
      ["COMMIT_TIMESTAMP", "The timestamp when the transaction was committed."],
      ["ROW_ID", "The ROWID of the row modified by a DML operation."],
      [
        "UNDO_SQL",
        "The SQL statement that can be used to undo the DML operation.",
      ],
      [
        "UNDO_CHANGE#",
        "The Undo SCN or change number associated with the operation.",
      ],
      ["NOCASCADE", "Backs out only the specified transaction, if possible."],
      [
        "CASCADE",
        "Backs out all transactions and their dependent transactions.",
      ],
      [
        "NONCONFLICT_ONLY",
        "Backs out changes to nonconflicting rows of the specified transaction only.",
      ],
      [
        "NOCASCADE_FORCE",
        "Backs out the specified transactions while ignoring dependent transactions.",
      ],
      [
        "Flashback Transaction Query",
        "Records UPDATE and DELETE statements but does not record INSERT statements.",
      ],
      [
        "System Global Area (SGA)",
        "A group of memory structures for an Oracle instance shared by database users.",
      ],
      [
        "Program Global Area (PGA)",
        "Memory containing private data allocated for an individual server process or connection.",
      ],
      [
        "ALTER SYSTEM SET SGA_TARGET = 0;",
        "Dynamically disables Automatic Shared Memory Management (ASMM) by setting SGA_TARGET to zero.",
      ],
      [
        "LAB",
        "Practice section for applying the recovery, flashback, and memory concepts in this reviewer.",
      ],
      [
        "CASCADE",
        "This option backs out all transactions and their dependent transactions.",
      ],
      [
        "NOCASCADE",
        "This option backs out only the specified transaction, if possible.",
      ],
      [
        "NOCASCADE_FORCE",
        "This option backs out the specified transactions while ignoring dependent transactions.",
      ],
      [
        "NONCONFLICT_ONLY",
        "This option backs out changes to nonconflicting rows of the specified transaction only.",
      ],
      [
        "COMPATIBLE Initialization Parameter",
        "The COMPATIBLE initialization parameter must be set to 10.2 or higher when using guaranteed restore points.",
      ],
      [
        "ARCHIVELOG Mode",
        "The database must be running in ARCHIVELOG mode when using guaranteed restore points.",
      ],
      [
        "Archived Redo Log Files",
        "Archived redo log files must be available starting from the time of the first guaranteed restore point.",
      ],
      [
        "Flash Recovery Area",
        "A Flash Recovery Area must be configured when using guaranteed restore points.",
      ],
      [
        "System Global Area (SGA)",
        "The SGA is a group of memory structures for an Oracle instance that are shared by the users of the database instance.",
      ],
      [
        "Database Buffer Cache",
        "The database buffer cache holds blocks of data recently read from disk and modified or newly added blocks resulting from DML statements.",
      ],
      [
        "NOCASCADE_FORCE",
        "This option backs out the specified transactions while ignoring dependent transactions.",
      ],
    ],
  },
  uft: {
    title: "Unified Functional Testing",
    shortTitle: "UFT",
    subtitle: "Objects, actions, repositories, and automated testing.",
    terms: [
      [
        "Test Object to Identify",
        "The name of the test object as it appears in the Object Repository and is used to identify the object during testing.",
      ],
      [
        "Action Sheet",
        "A sheet that enables you to insert data that applies only to a specific action.",
      ],
      [
        "Relation Details",
        "Displays the details of the visual relationship between the selected related object and the object being identified.",
      ],
      [
        "Reusable Action",
        "An action that can be stored and reused by other tests or called multiple times when needed.",
      ],
      [
        "Object Repository",
        "A repository that stores information about test objects and enables you to associate shared object repositories with actions in a test.",
      ],
      [
        "Reusable Action",
        "An action that can be called multiple times by the local test, allowing the same action to be reused instead of recreated.",
      ],
      [
        "Object Details Area (Checkpoint Objects)",
        "An area that allows you to view the properties of a checkpoint object in the same way as in the relevant Checkpoint Properties dialog box.",
      ],
      [
        "Preview",
        "Highlights the visual relationship between related objects and the objects matching the test object to identify while the main UFT window is hidden.",
      ],
      [
        "Distance and Hierarchy",
        "Enables you to define related objects based on their distance or hierarchical location relative to the object being identified.",
      ],
      [
        "Test with Multiple Actions",
        "A test in which an action can be divided into logical sections, such as the Login, Create New Order, and Logoff processes.",
      ],
      [
        "Test Object Image Area (Insight Test Objects)",
        "Displays the image that UFT for GUI Testing uses to identify an object in the application.",
      ],
      [
        "Object Details Area (Output Value Objects)",
        "Enables you to view the properties of an output value object in the same way as in the relevant properties dialog box.",
      ],
      [
        "Object Repository Manager Dialog Box",
        "Enables you to open multiple shared object repositories and modify them as required.",
      ],
      [
        "Object Repository Manager",
        "Enables you to open multiple shared object repositories and modify them as needed.",
      ],
      ["Nested Action", "An action placed inside another action."],
      [
        "Merging Objects",
        "You can merge objects from a local object repository directly into a shared object repository associated with the same action or component.",
      ],
      [
        "Shared Object Repositories",
        "Multiple shared object repositories can be associated with a test or action, allowing test objects to be stored and reused.",
      ],
      [
        "Shared Object Repository",
        "You can use a shared object repository for multiple tests, allowing the same test objects to be reused.",
      ],
      [
        "Web Tab",
        "When the Web Add-in is loaded, the Test Settings dialog box displays a Web tab containing Web-specific settings.",
      ],
      [
        "Automated Testing with UFT",
        "UFT for GUI Testing allows users to create automated tests with features such as recording and keyword-driven testing, reducing the need for manual script writing.",
      ],
      [
        "Shared Object Repository",
        "A shared object repository is useful when creating tests or components using keyword-driven methodologies rather than recording.",
      ],
      [
        "Shared Object Repositories",
        "You can open multiple shared object repositories and manage their test objects as needed.",
      ],
      ["Action", "A set of steps that are run together as a logical group."],
      [
        "Jenkins",
        "An automation server commonly used to automate building, testing, and deploying software.",
      ],
      [
        "Result Details",
        "A high-level results overview report containing general information about a test and its execution.",
      ],
      [
        "Checkpoints",
        "Verification points added to tests to confirm that the application behaves as expected.",
      ],
      [
        "HPE Unified Functional Testing Integration",
        "HPE UFT can integrate with Jenkins and other HPE and third-party application development tools, including HP Quality Center and HPE Application Lifecycle Management.",
      ],
      [
        "Web Application Objects",
        "Web applications generally use a greater variety of objects than Windows-based applications.",
      ],
      [
        "UFT Mobile Testing",
        "UFT creates and executes automated tests for native and cross-platform Android, iOS, and Windows apps.",
      ],
      [
        "Test Planning",
        "Before creating a test, determine exactly what you want to test in the application.",
      ],
      [
        "Reusable Action",
        "A reusable action is an action that can be called multiple times by the local test.",
      ],
      [
        "Test Objectives",
        "During test creation, you must determine exactly what you want to test in the application.",
      ],
      [
        "Record and Run Settings",
        "Settings selected before recording a desktop or Web application test.",
      ],
      [
        "Test Verification",
        "After recording, run a test to verify results and confirm expected behavior.",
      ],
      [
        "Captured Data",
        "A still image showing the state of an application at a particular step during a test.",
      ],
      [
        "Browser Navigation Timeout",
        "How long UFT waits for a Web page to load before timing out; the default is 90 seconds.",
      ],
      [
        "Test Planning",
        "Before creating tests, you must determine exactly what you want to test in the application.",
      ],
      [
        "Shared Object Repositories",
        "You can use multiple shared object repositories in a test, allowing objects to be shared and reused.",
      ],
      [
        "Non-Reusable Action",
        "An action that cannot be called by another test and can only be used within the local test.",
      ],
      [
        "Checkpoints",
        "Checkpoints can be added to tests during the regular test creation and editing process to verify expected application behavior.",
      ],
      [
        "Object Management Area",
        "An area showing the properties and property values used to identify a test object during a run.",
      ],
      [
        "Web Classes and Web Objects",
        "Web applications use Web classes and Web objects to represent and identify elements in the application.",
      ],
      [
        "Object Repository",
        "When an object repository is opened, it opens in read-only mode by default to help prevent unintended changes.",
      ],
      [
        "HPE Unified Functional Testing",
        "A tool with an interactive visual interface for viewing, manipulating, and evaluating an application GUI.",
      ],
      [
        "Cable Testers",
        "Specialized handheld devices designed for testing various types of data communication cabling.",
      ],
      [
        "Platforms",
        "The HPE Unified Functional Testing platform is suited for organizations developing complex desktop, mobile, or web applications intended for use on a variety of devices and operating systems.",
      ],
      [
        "IT Professionals",
        "The UFT platform is suitable for development, testing, and IT professionals because of its automated functionality and performance testing tools.",
      ],
      [
        "Enterprise Deployment",
        "HPE UFT is available as on-premises software for enterprise deployment or as software as a service through popular web browsers.",
      ],
      [
        "Automated Functional Testing",
        "Enables functional tests to run automatically, increasing development speed and reducing delivery costs.",
      ],
      [
        "HPE Unified Functional Testing (UFT)",
        "HPE software that incorporates important legacy products such as QuickTest Professional, WinRunner, and HP Service Test.",
      ],
      [
        "UFT",
        "The platform supports both keyword-driven and object-based automated functional testing, as well as manual scripting for users who prefer a hands-on approach.",
      ],
      [
        "Test",
        "To create a new test, users open a new project and select the type of application, such as Windows desktop, mobile, or Web.",
      ],
      [
        "Mobile Application",
        "UFT can install or push apps to real Android, iOS, or Windows devices for interaction and testing.",
      ],
      [
        "Manual or Keyword-Based Actions",
        "UFT records manual or keyword-based on-screen actions and commands performed by the user.",
      ],
      [
        "Record and Run Settings",
        "For desktop or Web applications, users select the appropriate settings in the Record and Run Settings dialog box and begin the test by selecting Record.",
      ],
      [
        "HPE Unified Functional Testing (UFT)",
        "HPE software that features legacy products such as QuickTest Professional, WinRunner, and HP Service Test.",
      ],
      [
        "Automated Functional Testing",
        "Enables functional tests to be performed automatically, helping increase development speed and reduce testing costs.",
      ],
    ],
  },
};

function setupThemeToggle() {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("reviewr-theme");
  const theme =
    savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
  const button = document.createElement("button");
  const actions = document.createElement("div");
  const status = document.querySelector(".status-pill");

  root.dataset.theme = theme;
  actions.className = "topbar-actions";
  button.className = "theme-toggle";
  button.type = "button";
  button.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = nextTheme;
    localStorage.setItem("reviewr-theme", nextTheme);
    updateThemeButton(button, nextTheme);
    updateThemeColor(nextTheme);
  });
  updateThemeButton(button, theme);
  updateThemeColor(theme);

  status.replaceWith(actions);
  actions.append(status, button);
}

function updateThemeButton(button, theme) {
  const isLight = theme === "light";
  button.textContent = isLight ? "☾" : "☀";
  button.setAttribute(
    "aria-label",
    `Switch to ${isLight ? "dark" : "light"} mode`,
  );
  button.title = `${isLight ? "Dark" : "Light"} mode`;
}

function updateThemeColor(theme) {
  document.querySelector('meta[name="theme-color"]').content =
    theme === "light" ? "#f5f3ed" : "#101114";
}

function setupBackToTop() {
  const button = document.createElement("button");
  button.className = "back-to-top";
  button.type = "button";
  button.textContent = "↑";
  button.setAttribute("aria-label", "Back to top");
  button.title = "Back to top";

  const updateVisibility = () => {
    button.classList.toggle("is-visible", window.scrollY > 500);
  };

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  });
  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();
  document.body.append(button);
}

function renderStudyPage() {
  const subjectKey = document.body.dataset.subject;
  const subject = subjectData[subjectKey];
  if (!subject) return;

  document.title = `Reviewr | ${subject.shortTitle}`;
  document.querySelector("[data-title]").textContent = subject.title;
  document.querySelector("[data-subtitle]").textContent = subject.subtitle;
  const list = document.querySelector("[data-terms]");
  const count = document.querySelector("[data-count]");

  const renderTerms = (items) => {
    list.innerHTML = items.length
      ? items
          .map(
            ([term, definition]) =>
              `<details class="term"><summary>${term}</summary><p class="definition">${definition}</p></details>`,
          )
          .join("")
      : '<p class="empty">No matching terms found.</p>';
    count.textContent = `${items.length} terms`;
  };

  renderTerms(subject.terms);
  document.querySelector("[data-search]").addEventListener("input", (event) => {
    const query = event.target.value.toLowerCase().trim();
    renderTerms(
      subject.terms.filter(([term, definition]) =>
        `${term} ${definition}`.toLowerCase().includes(query),
      ),
    );
  });
}

setupThemeToggle();
setupBackToTop();
if (document.body.dataset.subject) renderStudyPage();
