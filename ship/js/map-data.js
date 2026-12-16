
var MAP_POINTS = [
  {
    kind: "campus",
    label: "University of Maryland",
    name: "University of Maryland, College Park",
    address: "College Park, Md.",
    detail: "Home to the university's Veterans Center and Veteran Student Life office.",
    travel: "",
    lat: 38.9904,
    lng: -76.9439
  },
  {
    kind: "va",
    label: "Washington DC VA Medical Center",
    name: "Washington DC VA Medical Center",
    address: "50 Irving St. NW, Washington",
    detail: "The main hospital of the Washington DC VA health care system.",
    travel: "About 25 minutes by car or 57 minutes by public transit from the University of Maryland.",
    lat: 38.9289,
    lng: -77.0103
  },
  {
    kind: "va",
    label: "Camp Springs VA clinic",
    name: "Southern Prince George's County VA Clinic",
    address: "5801 Allentown Road, Camp Springs, Md.",
    detail: "Outpatient clinic that offers mental health care, according to VA.",
    travel: "About 30 minutes by car or 1 hour, 29 minutes by public transit from the University of Maryland.",
    lat: 38.8067,
    lng: -76.9025
  },
  {
    kind: "vetcenter",
    label: "Prince George's County Vet Center",
    minor: true,      // label hidden on phones to avoid overlap
    name: "Prince George's County Vet Center",
    address: "7905 Malcolm Road, Clinton, Md.",
    detail: "Free, confidential counseling for veterans, service members and their families in a non-medical setting, according to VA.",
    travel: "About 33 minutes by car or 1 hour, 49 minutes by public transit from the University of Maryland.",
    side: "left",
    lat: 38.7809,
    lng: -76.8899
  },
  {
    kind: "vetcenter",
    label: "Silver Spring Vet Center",
    minor: true,      // label would run off the left edge on phones
    name: "Silver Spring Vet Center",
    address: "2900 Linden Lane, Suite 100, Silver Spring, Md.",   
    detail: "Free, confidential counseling for veterans, service members and their families in a non-medical setting, according to VA.",
    travel: "About 24 minutes by car or 1 hour, 10 minutes by public transit from the University of Maryland.",
    side: "left",
    lat: 39.0149,
    lng: -77.0575
  },
  {
    kind: "va",
    label: "Baltimore VA Medical Center",
    minor: true,      // label hidden on phones to avoid overlap
    name: "Baltimore VA Medical Center",
    address: "10 N. Greene St., Baltimore",
    detail: "VA's Baltimore-based health care system has VITAL partnerships with three schools: UMBC, Towson and CCBC.",
    travel: "About 39 minutes by car or 1 hour, 48 minutes by public transit from the University of Maryland.",
    side: "left",
    lat: 39.2899,
    lng: -76.6245
  },

  /* Campuses covered by VA Maryland's three VITAL partnerships (UMBC,
     Towson, CCBC), per VA Maryland, Dec. 16, 2026. VA's locator:
     https://www.mentalhealth.va.gov/student-veteran/vital-program-sites.asp */
  {
    kind: "vital",
    label: "UMBC",
    name: "University of Maryland, Baltimore County",
    address: "1000 Hilltop Circle, Baltimore",
    detail: "Listed as a VITAL campus on VA's online locator.",
    travel: "About 29 minutes by car from the University of Maryland.",
    lat: 39.2524,
    lng: -76.7089
  },
  {
    kind: "vital",
    label: "CCBC Catonsville: in-person VITAL services",
    minor: true,      // label hidden on phones to avoid overlap
    name: "Community College of Baltimore County, Catonsville",
    address: "800 S. Rolling Road, Catonsville, Md.",
    detail: "In-person VITAL services.",
    travel: "",
    side: "left",
    lat: 39.2523,
    lng: -76.7353
  },
  {
    kind: "vital",
    label: "Towson University",
    side: "left",
    name: "Towson University",
    address: "8000 York Road, Towson, Md.",
    detail: "Listed as a VITAL campus on VA's online locator.",
    travel: "",
    lat: 39.3870,
    lng: -76.6186
  },
  {
    kind: "vital",
    label: "CCBC Essex: covered by CCBC's partnership; in-person help at Catonsville",
    minor: true,      // long label; on phones it shows in the popup
    wrap: true,
    name: "Community College of Baltimore County, Essex",
    address: "7201 Rossville Blvd., Baltimore",
    detail: "Covered by CCBC's partnership; in-person help at Catonsville.",
    travel: "",
    lat: 39.3547,
    lng: -76.4803
  }
];
