
// ===== DATA =====
const COLLEGES = [
  {
    "name": "IIT Bombay",
    "city": "Mumbai",
    "state": "Maharashtra",
    "website": "https://www.iitb.ac.in",
    "courses": [
      "Engineering",
      "Science",
      "Management"
    ]
  },
  {
    "name": "IIT Delhi",
    "city": "New Delhi",
    "state": "Delhi",
    "website": "https://home.iitd.ac.in",
    "courses": [
      "Engineering",
      "Science",
      "Management"
    ]
  },
  {
    "name": "IIT Kanpur",
    "city": "Kanpur",
    "state": "Uttar Pradesh",
    "website": "https://www.iitk.ac.in",
    "courses": [
      "Engineering",
      "Science",
      "Management"
    ]
  },
  {
    "name": "IIT Kharagpur",
    "city": "Kharagpur",
    "state": "West Bengal",
    "website": "https://www.iitkgp.ac.in",
    "courses": [
      "Engineering",
      "Science",
      "Management",
      "Law"
    ]
  },
  {
    "name": "IIT Madras",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "website": "https://www.iitm.ac.in",
    "courses": [
      "Engineering",
      "Science",
      "Management"
    ]
  },
  {
    "name": "IIT Roorkee",
    "city": "Roorkee",
    "state": "Uttarakhand",
    "website": "https://www.iitr.ac.in",
    "courses": [
      "Engineering",
      "Science",
      "Management"
    ]
  },
  {
    "name": "IIT Guwahati",
    "city": "Guwahati",
    "state": "Assam",
    "website": "https://www.iitg.ac.in",
    "courses": [
      "Engineering",
      "Science",
      "Management"
    ]
  },
  {
    "name": "IIT Bhubaneswar",
    "city": "Bhubaneswar",
    "state": "Odisha",
    "website": "https://www.iitbbs.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "IIT Indore",
    "city": "Indore",
    "state": "Madhya Pradesh",
    "website": "https://www.iiti.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "IIT Gandhinagar",
    "city": "Gandhinagar",
    "state": "Gujarat",
    "website": "https://www.iitgn.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "IIT Mandi",
    "city": "Mandi",
    "state": "Himachal Pradesh",
    "website": "https://www.iitmandi.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "IIT Jodhpur",
    "city": "Jodhpur",
    "state": "Rajasthan",
    "website": "https://www.iitj.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "IIT Hyderabad",
    "city": "Sangareddy",
    "state": "Telangana",
    "website": "https://iith.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "IIT Bhilai",
    "city": "Bhilai",
    "state": "Chhattisgarh",
    "website": "https://www.iitbhilai.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "IIT Dharwad",
    "city": "Dharwad",
    "state": "Karnataka",
    "website": "https://www.iitdh.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "NIT Trichy",
    "city": "Tiruchirappalli",
    "state": "Tamil Nadu",
    "website": "https://www.nitt.edu",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "NIT Surathkal",
    "city": "Mangaluru",
    "state": "Karnataka",
    "website": "https://www.nitk.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "NIT Warangal",
    "city": "Warangal",
    "state": "Telangana",
    "website": "https://www.nitw.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "NIT Calicut",
    "city": "Kozhikode",
    "state": "Kerala",
    "website": "https://www.nitc.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "NIT Rourkela",
    "city": "Rourkela",
    "state": "Odisha",
    "website": "https://nitrkl.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "NIT Kurukshetra",
    "city": "Kurukshetra",
    "state": "Haryana",
    "website": "https://nitkkr.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "NIT Durgapur",
    "city": "Durgapur",
    "state": "West Bengal",
    "website": "https://nitdgp.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "NIT Hamirpur",
    "city": "Hamirpur",
    "state": "Himachal Pradesh",
    "website": "http://nith.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "NIT Patna",
    "city": "Patna",
    "state": "Bihar",
    "website": "http://www.nitp.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "NIT Raipur",
    "city": "Raipur",
    "state": "Chhattisgarh",
    "website": "http://www.nitrr.ac.in",
    "courses": [
      "Engineering",
      "Science"
    ]
  },
  {
    "name": "IISc Bengaluru",
    "city": "Bengaluru",
    "state": "Karnataka",
    "website": "https://www.iisc.ac.in",
    "courses": [
      "Science",
      "Engineering"
    ]
  },
  {
    "name": "IISER Pune",
    "city": "Pune",
    "state": "Maharashtra",
    "website": "https://www.iiserpune.ac.in",
    "courses": [
      "Science"
    ]
  },
  {
    "name": "IISER Kolkata",
    "city": "Mohanpur",
    "state": "West Bengal",
    "website": "https://www.iiserkol.ac.in",
    "courses": [
      "Science"
    ]
  },
  {
    "name": "IISER Thiruvananthapuram",
    "city": "Thiruvananthapuram",
    "state": "Kerala",
    "website": "https://www.iisertvm.ac.in",
    "courses": [
      "Science"
    ]
  },
  {
    "name": "IISER Bhopal",
    "city": "Bhopal",
    "state": "Madhya Pradesh",
    "website": "https://www.iiserb.ac.in",
    "courses": [
      "Science"
    ]
  },
  {
    "name": "Delhi University",
    "city": "New Delhi",
    "state": "Delhi",
    "website": "http://www.du.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Law",
      "Education"
    ]
  },
  {
    "name": "Jawaharlal Nehru University (JNU)",
    "city": "New Delhi",
    "state": "Delhi",
    "website": "https://www.jnu.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management"
    ]
  },
  {
    "name": "Banaras Hindu University (BHU)",
    "city": "Varanasi",
    "state": "Uttar Pradesh",
    "website": "https://www.bhu.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Medical",
      "Law",
      "Management",
      "Agriculture",
      "Education"
    ]
  },
  {
    "name": "Aligarh Muslim University (AMU)",
    "city": "Aligarh",
    "state": "Uttar Pradesh",
    "website": "https://www.amu.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Medical",
      "Law",
      "Management",
      "Education"
    ]
  },
  {
    "name": "University of Hyderabad",
    "city": "Hyderabad",
    "state": "Telangana",
    "website": "https://uohyd.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management"
    ]
  },
  {
    "name": "Osmania University",
    "city": "Hyderabad",
    "state": "Telangana",
    "website": "https://www.osmania.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Law",
      "Management"
    ]
  },
  {
    "name": "Anna University",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "website": "https://www.annauniv.edu",
    "courses": [
      "Engineering",
      "Science",
      "Management"
    ]
  },
  {
    "name": "Jadavpur University",
    "city": "Kolkata",
    "state": "West Bengal",
    "website": "http://www.jaduniv.edu.in",
    "courses": [
      "Engineering",
      "Arts",
      "Science"
    ]
  },
  {
    "name": "University of Calcutta",
    "city": "Kolkata",
    "state": "West Bengal",
    "website": "https://www.caluniv.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Law",
      "Management",
      "Education"
    ]
  },
  {
    "name": "University of Mumbai",
    "city": "Mumbai",
    "state": "Maharashtra",
    "website": "https://mu.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Law",
      "Education"
    ]
  },
  {
    "name": "University of Madras",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "website": "https://www.unom.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Education"
    ]
  },
  {
    "name": "University of Rajasthan",
    "city": "Jaipur",
    "state": "Rajasthan",
    "website": "https://www.uniraj.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Law",
      "Management",
      "Education"
    ]
  },
  {
    "name": "Goa University",
    "city": "Taleigao",
    "state": "Goa",
    "website": "https://www.unigoa.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management"
    ]
  },
  {
    "name": "Mahatma Gandhi University",
    "city": "Kottayam",
    "state": "Kerala",
    "website": "https://www.mgu.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Education"
    ]
  },
  {
    "name": "North-Eastern Hill University (NEHU)",
    "city": "Shillong",
    "state": "Meghalaya",
    "website": "https://nehu.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management"
    ]
  },
  {
    "name": "Guru Gobind Singh Indraprastha University (GGSIPU)",
    "city": "New Delhi",
    "state": "Delhi",
    "website": "http://www.ipu.ac.in",
    "courses": [
      "Engineering",
      "Management",
      "Law",
      "Education",
      "Science"
    ]
  },
  {
    "name": "Jamia Millia Islamia (JMI)",
    "city": "New Delhi",
    "state": "Delhi",
    "website": "https://www.jmi.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Law",
      "Education"
    ]
  },
  {
    "name": "Vellore Institute of Technology (VIT)",
    "city": "Vellore",
    "state": "Tamil Nadu",
    "website": "https://vit.ac.in",
    "courses": [
      "Engineering",
      "Management",
      "Science"
    ]
  },
  {
    "name": "SRM Institute of Science and Technology",
    "city": "Chennai",
    "state": "Tamil Nadu",
    "website": "https://www.srmist.edu.in",
    "courses": [
      "Engineering",
      "Medical",
      "Management",
      "Science"
    ]
  },
  {
    "name": "Amity University",
    "city": "Noida",
    "state": "Uttar Pradesh",
    "website": "https://www.amity.edu",
    "courses": [
      "Engineering",
      "Management",
      "Law",
      "Arts",
      "Science"
    ]
  },
  {
    "name": "Lovely Professional University (LPU)",
    "city": "Phagwara",
    "state": "Punjab",
    "website": "https://www.lpu.in",
    "courses": [
      "Engineering",
      "Management",
      "Law",
      "Design",
      "Arts",
      "Science"
    ]
  },
  {
    "name": "Chandigarh University",
    "city": "Mohali",
    "state": "Punjab",
    "website": "https://www.cuchd.in",
    "courses": [
      "Engineering",
      "Management",
      "Law",
      "Design",
      "Arts",
      "Science"
    ]
  },
  {
    "name": "Christ University",
    "city": "Bengaluru",
    "state": "Karnataka",
    "website": "https://christuniversity.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Law",
      "Education"
    ]
  },
  {
    "name": "Manipal Academy of Higher Education",
    "city": "Manipal",
    "state": "Karnataka",
    "website": "https://manipal.edu",
    "courses": [
      "Engineering",
      "Medical",
      "Management",
      "Design",
      "Science"
    ]
  },
  {
    "name": "Jain University",
    "city": "Bengaluru",
    "state": "Karnataka",
    "website": "https://www.jainuniversity.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Design"
    ]
  },
  {
    "name": "Symbiosis International University",
    "city": "Pune",
    "state": "Maharashtra",
    "website": "https://www.siu.edu.in",
    "courses": [
      "Management",
      "Law",
      "Design",
      "Arts",
      "Science"
    ]
  },
  {
    "name": "Savitribai Phule Pune University",
    "city": "Pune",
    "state": "Maharashtra",
    "website": "http://www.unipune.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Education"
    ]
  },
  {
    "name": "Shiv Nadar University",
    "city": "Greater Noida",
    "state": "Uttar Pradesh",
    "website": "https://www.snu.edu.in",
    "courses": [
      "Engineering",
      "Management",
      "Arts",
      "Science"
    ]
  },
  {
    "name": "Ashoka University",
    "city": "Sonepat",
    "state": "Haryana",
    "website": "https://www.ashoka.edu.in",
    "courses": [
      "Arts",
      "Science",
      "Management"
    ]
  },
  {
    "name": "O.P. Jindal Global University",
    "city": "Sonipat",
    "state": "Haryana",
    "website": "https://jgu.edu.in",
    "courses": [
      "Law",
      "Management",
      "Arts"
    ]
  },
  {
    "name": "Birla Institute of Technology and Science (BITS Pilani)",
    "city": "Pilani",
    "state": "Rajasthan",
    "website": "https://www.bits-pilani.ac.in",
    "courses": [
      "Engineering",
      "Management",
      "Science"
    ]
  },
  {
    "name": "Birla Institute of Technology (BIT Mesra)",
    "city": "Mesra",
    "state": "Jharkhand",
    "website": "https://www.bitmesra.ac.in",
    "courses": [
      "Engineering",
      "Management",
      "Science"
    ]
  },
  {
    "name": "Kalinga Institute of Industrial Technology (KIIT University)",
    "city": "Bhubaneswar",
    "state": "Odisha",
    "website": "https://kiit.ac.in",
    "courses": [
      "Engineering",
      "Medical",
      "Management",
      "Law",
      "Design",
      "Science"
    ]
  },
  {
    "name": "Chandigarh Group of Colleges (CGC Landran)",
    "city": "Mohali",
    "state": "Punjab",
    "website": "https://www.cgc.edu.in",
    "courses": [
      "Engineering",
      "Management",
      "Law",
      "Design"
    ]
  },
  {
    "name": "Galgotias University",
    "city": "Greater Noida",
    "state": "Uttar Pradesh",
    "website": "https://www.galgotiasuniversity.edu.in",
    "courses": [
      "Engineering",
      "Management",
      "Law",
      "Design"
    ]
  },
  {
    "name": "Sharda University",
    "city": "Greater Noida",
    "state": "Uttar Pradesh",
    "website": "https://www.sharda.ac.in",
    "courses": [
      "Engineering",
      "Medical",
      "Management",
      "Law",
      "Design"
    ]
  },
  {
    "name": "Integral University Lucknow",
    "city": "Lucknow",
    "state": "Uttar Pradesh",
    "website": "https://www.iul.ac.in",
    "courses": [
      "Engineering",
      "Medical",
      "Management",
      "Law",
      "Design",
      "Agriculture"
    ]
  },
  {
    "name": "AIIMS Delhi",
    "city": "New Delhi",
    "state": "Delhi",
    "website": "https://www.aiims.edu",
    "courses": [
      "Medical",
      "Science"
    ]
  },
  {
    "name": "Christian Medical College (CMC Vellore)",
    "city": "Vellore",
    "state": "Tamil Nadu",
    "website": "https://www.cmch-vellore.edu",
    "courses": [
      "Medical"
    ]
  },
  {
    "name": "Armed Forces Medical College (AFMC Pune)",
    "city": "Pune",
    "state": "Maharashtra",
    "website": "https://afmc.nic.in",
    "courses": [
      "Medical"
    ]
  },
  {
    "name": "King George\u2019s Medical University (KGMU Lucknow)",
    "city": "Lucknow",
    "state": "Uttar Pradesh",
    "website": "https://www.kgmu.org",
    "courses": [
      "Medical"
    ]
  },
  {
    "name": "JIPMER Puducherry",
    "city": "Puducherry",
    "state": "Puducherry",
    "website": "https://jipmer.edu.in",
    "courses": [
      "Medical"
    ]
  },
  {
    "name": "Osmania Medical College",
    "city": "Hyderabad",
    "state": "Telangana",
    "website": "https://www.osmaniamedicalcollege.org",
    "courses": [
      "Medical"
    ]
  },
  {
    "name": "NLSIU Bangalore",
    "city": "Bengaluru",
    "state": "Karnataka",
    "website": "https://www.nls.ac.in",
    "courses": [
      "Law"
    ]
  },
  {
    "name": "NALSAR Hyderabad",
    "city": "Hyderabad",
    "state": "Telangana",
    "website": "https://www.nalsar.ac.in",
    "courses": [
      "Law"
    ]
  },
  {
    "name": "NLU Delhi",
    "city": "New Delhi",
    "state": "Delhi",
    "website": "https://nludelhi.ac.in",
    "courses": [
      "Law"
    ]
  },
  {
    "name": "WBNUJS Kolkata",
    "city": "Kolkata",
    "state": "West Bengal",
    "website": "https://www.nujs.edu",
    "courses": [
      "Law"
    ]
  },
  {
    "name": "Punjab Agricultural University",
    "city": "Ludhiana",
    "state": "Punjab",
    "website": "https://www.pau.edu",
    "courses": [
      "Agriculture",
      "Science"
    ]
  },
  {
    "name": "G.B. Pant University of Agriculture and Technology",
    "city": "Pantnagar",
    "state": "Uttarakhand",
    "website": "https://www.gbpuat.ac.in",
    "courses": [
      "Agriculture",
      "Science"
    ]
  },
  {
    "name": "Indian Agricultural Research Institute (IARI Delhi)",
    "city": "New Delhi",
    "state": "Delhi",
    "website": "https://www.iari.res.in",
    "courses": [
      "Agriculture",
      "Science"
    ]
  },
  {
    "name": "Indian Statistical Institute (ISI Kolkata)",
    "city": "Kolkata",
    "state": "West Bengal",
    "website": "https://www.isical.ac.in",
    "courses": [
      "Science"
    ]
  },
  {
    "name": "Tata Institute of Social Sciences (TISS Mumbai)",
    "city": "Mumbai",
    "state": "Maharashtra",
    "website": "https://tiss.edu",
    "courses": [
      "Arts",
      "Management"
    ]
  },
  {
    "name": "School of Planning and Architecture (SPA Delhi)",
    "city": "New Delhi",
    "state": "Delhi",
    "website": "http://spa.ac.in",
    "courses": [
      "Other",
      "Design"
    ]
  },
  {
    "name": "National Institute of Fashion Technology (NIFT Delhi)",
    "city": "New Delhi",
    "state": "Delhi",
    "website": "https://nift.ac.in/delhi",
    "courses": [
      "Design"
    ]
  },
  {
    "name": "Film and Television Institute of India (FTII Pune)",
    "city": "Pune",
    "state": "Maharashtra",
    "website": "https://ftii.ac.in",
    "courses": [
      "Design",
      "Other"
    ]
  },
  {
    "name": "Doon University",
    "city": "Dehradun",
    "state": "Uttarakhand",
    "website": "https://www.doonuniversity.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management"
    ]
  },
  {
    "name": "Graphic Era University",
    "city": "Dehradun",
    "state": "Uttarakhand",
    "website": "https://geu.ac.in",
    "courses": [
      "Engineering",
      "Management",
      "Science"
    ]
  },
  {
    "name": "Tulas Institute",
    "city": "Dehradun",
    "state": "Uttarakhand",
    "website": "https://tulas.edu.in",
    "courses": [
      "Engineering",
      "Management"
    ]
  },
  {
    "name": "Minerva Group of Institutions",
    "city": "Dehradun",
    "state": "Uttarakhand",
    "website": "https://dehraduncolleges.com/minerva-group-of-institutions/",
    "courses": [
      "Arts",
      "Science",
      "Management"
    ]
  },
  {
    "name": "Alpine Institute of Management & Technology",
    "city": "Dehradun",
    "state": "Uttarakhand",
    "website": "https://alpinecollege.edu.in",
    "courses": [
      "Engineering",
      "Management",
      "Science"
    ]
  },
  {
    "name": "Uttaranchal University",
    "city": "Dehradun",
    "state": "Uttarakhand",
    "website": "https://www.uudoon.in",
    "courses": [
      "Engineering",
      "Management",
      "Law",
      "Science"
    ]
  },
  {
    "name": "Andhra University",
    "city": "Visakhapatnam",
    "state": "Andhra Pradesh",
    "website": "https://www.andhrauniversity.edu.in",
    "courses": [
      "Arts",
      "Science",
      "Engineering",
      "Management",
      "Law"
    ]
  },
  {
    "name": "Mysore University",
    "city": "Mysuru",
    "state": "Karnataka",
    "website": "https://uni-mysore.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Education"
    ]
  },
  {
    "name": "Lucknow University",
    "city": "Lucknow",
    "state": "Uttar Pradesh",
    "website": "https://www.lkouniv.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Law",
      "Education"
    ]
  },
  {
    "name": "Patna University",
    "city": "Patna",
    "state": "Bihar",
    "website": "https://patnauniversity.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Law"
    ]
  },
  {
    "name": "Ranchi University",
    "city": "Ranchi",
    "state": "Jharkhand",
    "website": "https://www.ranchiuniversity.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Law"
    ]
  },
  {
    "name": "Kurukshetra University",
    "city": "Kurukshetra",
    "state": "Haryana",
    "website": "https://www.kuk.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Law",
      "Education"
    ]
  },
  {
    "name": "Himachal Pradesh University",
    "city": "Shimla",
    "state": "Himachal Pradesh",
    "website": "https://hpuniv.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Education"
    ]
  },
  {
    "name": "Jammu University",
    "city": "Jammu",
    "state": "Jammu & Kashmir",
    "website": "http://www.jammuuniversity.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Law",
      "Education"
    ]
  },
  {
    "name": "Kashmir University",
    "city": "Srinagar",
    "state": "Jammu & Kashmir",
    "website": "https://www.kashmiruniversity.net",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Law",
      "Education"
    ]
  },
  {
    "name": "Tripura University",
    "city": "Suryamaninagar",
    "state": "Tripura",
    "website": "https://tripurauniv.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management"
    ]
  },
  {
    "name": "Mizoram University",
    "city": "Aizawl",
    "state": "Mizoram",
    "website": "https://mzu.edu.in",
    "courses": [
      "Arts",
      "Science",
      "Management"
    ]
  },
  {
    "name": "Sikkim Manipal University",
    "city": "Gangtok",
    "state": "Sikkim",
    "website": "https://smu.edu.in",
    "courses": [
      "Engineering",
      "Management",
      "Science"
    ]
  },
  {
    "name": "Pondicherry University",
    "city": "Puducherry",
    "state": "Puducherry",
    "website": "https://www.pondiuni.edu.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Law"
    ]
  },
  {
    "name": "Bharathiar University",
    "city": "Coimbatore",
    "state": "Tamil Nadu",
    "website": "https://b-u.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management"
    ]
  },
  {
    "name": "Periyar University",
    "city": "Salem",
    "state": "Tamil Nadu",
    "website": "https://periyaruniversity.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management"
    ]
  },
  {
    "name": "Alagappa University",
    "city": "Karaikudi",
    "state": "Tamil Nadu",
    "website": "https://alagappauniversity.ac.in",
    "courses": [
      "Arts",
      "Science",
      "Management",
      "Education"
    ]
  }
];
const ALL_STATES = Array.from(new Set(COLLEGES.map(c => c.state))).sort();
const ALL_COURSES = ["Engineering","Medical","Management","Law","Arts","Science","Education","Design","Agriculture","Other"];

// ===== Helpers =====
function getParam(key){ const url=new URL(window.location.href); return url.searchParams.get(key); }
function setParam(key,val){ const url=new URL(window.location.href); if(val) url.searchParams.set(key,val); else url.searchParams.delete(key); window.history.replaceState(null,'',url.toString()); }

// ===== Rendering =====
function renderColleges(list){
  const grid=document.querySelector("#grid"); if(!grid) return;
  if(!list.length){ grid.innerHTML='<div class="empty">No colleges found. Try different filters.</div>'; return; }
  grid.innerHTML=list.map(c=>`
    <div class="card">
      <div class="card-title">${c.name}</div>
      <div class="card-meta">${c.city?c.city+', ':''}${c.state}</div>
      <div class="chips">${(c.courses||[]).map(cc=>`<span class="chip">${cc}</span>`).join('')}</div>
      <div class="card-actions">
        <a href="${c.website}" target="_blank" rel="noopener" class="btn">Official Website</a>
      </div>
    </div>`).join('');
}

// ===== Filters =====
function initFilters(){
  const stateSel=document.querySelector("#stateFilter");
  const courseSel=document.querySelector("#courseFilter");
  const searchBox=document.querySelector("#searchBox");
  if(stateSel){ stateSel.innerHTML='<option value="">All States</option>'+ALL_STATES.map(s=>`<option>${s}</option>`).join(''); const sp=getParam('state'); if(sp) stateSel.value=sp; }
  if(courseSel){ courseSel.innerHTML='<option value="">All Courses</option>'+ALL_COURSES.map(s=>`<option>${s}</option>`).join(''); const cp=getParam('course'); if(cp) courseSel.value=cp; }
  if(searchBox){ const qp=getParam('q'); if(qp) searchBox.value=qp; }
}

function applyFilters(){
  const q=(document.querySelector('#searchBox')?.value||'').toLowerCase().trim();
  const state=document.querySelector('#stateFilter')?.value||'';
  const course=document.querySelector('#courseFilter')?.value||'';
  let list=COLLEGES.slice();
  if(state) list=list.filter(c=>c.state===state);
  if(course) list=list.filter(c=>Array.isArray(c.courses) && c.courses.includes(course));
  if(q) list=list.filter(c=>c.name.toLowerCase().includes(q));
  // sync params
  setParam('state', state); setParam('course', course); setParam('q', q);
  renderColleges(list);
}

function initCollegesPage(){
  initFilters();
  ['#searchBox','#stateFilter','#courseFilter'].forEach(sel=>{
    const el=document.querySelector(sel); if(el) el.addEventListener('input', applyFilters);
  });
  applyFilters();
}

// ===== Courses Page quick-links =====
function initCoursesLinks(){
  document.querySelectorAll('[data-course]').forEach(el=>{
    el.addEventListener('click',()=>{
      const c=el.getAttribute('data-course');
      window.location.href='colleges.html?course='+encodeURIComponent(c);
    });
  });
}

// ===== Boot =====
document.addEventListener('DOMContentLoaded',()=>{
  if(document.body.classList.contains('page-colleges')) initCollegesPage();
  if(document.body.classList.contains('page-courses')) initCoursesLinks();
});
