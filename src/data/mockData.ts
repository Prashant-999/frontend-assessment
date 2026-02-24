export interface School {
  id: number;
  instituteName: string;
  domain: string;
  schoolName: string;
  schoolSubDomain: string;
  status: 'Active' | 'Inactive';
}

const rawData = [
  {
    "instituteName": "Osmania University",
    "domain": "osmaniauniversity.edu",
    "schoolName": "Pune International School",
    "schoolSubDomain": "ybndgj.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Anna University",
    "domain": "annauniversity.edu",
    "schoolName": "Delhi Public School",
    "schoolSubDomain": "enjtjv.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Kerala University",
    "domain": "keralauniversity.edu",
    "schoolName": "Kolkata International School",
    "schoolSubDomain": "swxaco.edu",
    "status": "Active"
  },
  {
    "instituteName": "Pune University",
    "domain": "puneuniversity.edu",
    "schoolName": "Kolkata Global School",
    "schoolSubDomain": "clpbbg.edu",
    "status": "Active"
  },
  {
    "instituteName": "Gujarat University",
    "domain": "gujaratuniversity.edu",
    "schoolName": "Bangalore Central School",
    "schoolSubDomain": "mmmtbq.edu",
    "status": "Active"
  },
  {
    "instituteName": "Kerala University",
    "domain": "keralauniversity.edu",
    "schoolName": "Chennai International School",
    "schoolSubDomain": "wjcdsk.edu",
    "status": "Active"
  },
  {
    "instituteName": "Rajasthan University",
    "domain": "rajasthanuniversity.edu",
    "schoolName": "Jaipur International School",
    "schoolSubDomain": "yyakam.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Gujarat University",
    "domain": "gujaratuniversity.edu",
    "schoolName": "Bangalore Model School",
    "schoolSubDomain": "alhmfk.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Gujarat University",
    "domain": "gujaratuniversity.edu",
    "schoolName": "Bangalore Public School",
    "schoolSubDomain": "hoacgd.edu",
    "status": "Active"
  },
  {
    "instituteName": "Calcutta University",
    "domain": "calcuttauniversity.edu",
    "schoolName": "Mumbai Global School",
    "schoolSubDomain": "ahnqfd.edu",
    "status": "Active"
  },
  {
    "instituteName": "Bangalore University",
    "domain": "bangaloreuniversity.edu",
    "schoolName": "Delhi Public School",
    "schoolSubDomain": "ubcezl.edu",
    "status": "Active"
  },
  {
    "instituteName": "Bangalore University",
    "domain": "bangaloreuniversity.edu",
    "schoolName": "Mumbai Central School",
    "schoolSubDomain": "bjxmlf.edu",
    "status": "Active"
  },
  {
    "instituteName": "University of Delhi",
    "domain": "universityofdelhi.edu",
    "schoolName": "Trivandrum International School",
    "schoolSubDomain": "uugazn.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Rajasthan University",
    "domain": "rajasthanuniversity.edu",
    "schoolName": "Hyderabad International School",
    "schoolSubDomain": "cytnhk.edu",
    "status": "Active"
  },
  {
    "instituteName": "Pune University",
    "domain": "puneuniversity.edu",
    "schoolName": "Kolkata Central School",
    "schoolSubDomain": "ixrjhf.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "University of Mumbai",
    "domain": "universityofmumbai.edu",
    "schoolName": "Pune Public School",
    "schoolSubDomain": "xxteof.edu",
    "status": "Active"
  },
  {
    "instituteName": "Pune University",
    "domain": "puneuniversity.edu",
    "schoolName": "Jaipur Model School",
    "schoolSubDomain": "cbocuu.edu",
    "status": "Active"
  },
  {
    "instituteName": "University of Delhi",
    "domain": "universityofdelhi.edu",
    "schoolName": "Jaipur Central School",
    "schoolSubDomain": "nlkikc.edu",
    "status": "Active"
  },
  {
    "instituteName": "Bangalore University",
    "domain": "bangaloreuniversity.edu",
    "schoolName": "Kolkata Public School",
    "schoolSubDomain": "bqizyl.edu",
    "status": "Active"
  },
  {
    "instituteName": "University of Delhi",
    "domain": "universityofdelhi.edu",
    "schoolName": "Kolkata Model School",
    "schoolSubDomain": "kwkeor.edu",
    "status": "Active"
  },
  {
    "instituteName": "Bangalore University",
    "domain": "bangaloreuniversity.edu",
    "schoolName": "Jaipur Public School",
    "schoolSubDomain": "lsrhtp.edu",
    "status": "Active"
  },
  {
    "instituteName": "Bangalore University",
    "domain": "bangaloreuniversity.edu",
    "schoolName": "Jaipur Model School",
    "schoolSubDomain": "ngjqrr.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Rajasthan University",
    "domain": "rajasthanuniversity.edu",
    "schoolName": "Bangalore Central School",
    "schoolSubDomain": "ghoqpz.edu",
    "status": "Active"
  },
  {
    "instituteName": "Anna University",
    "domain": "annauniversity.edu",
    "schoolName": "Ahmedabad Model School",
    "schoolSubDomain": "xjcyep.edu",
    "status": "Active"
  },
  {
    "instituteName": "Kerala University",
    "domain": "keralauniversity.edu",
    "schoolName": "Trivandrum International School",
    "schoolSubDomain": "nnakkf.edu",
    "status": "Active"
  },
  {
    "instituteName": "Osmania University",
    "domain": "osmaniauniversity.edu",
    "schoolName": "Jaipur Global School",
    "schoolSubDomain": "krshhl.edu",
    "status": "Active"
  },
  {
    "instituteName": "Anna University",
    "domain": "annauniversity.edu",
    "schoolName": "Mumbai Public School",
    "schoolSubDomain": "ycqfep.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Anna University",
    "domain": "annauniversity.edu",
    "schoolName": "Jaipur Central School",
    "schoolSubDomain": "failcs.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Rajasthan University",
    "domain": "rajasthanuniversity.edu",
    "schoolName": "Mumbai Public School",
    "schoolSubDomain": "hnnhkq.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Gujarat University",
    "domain": "gujaratuniversity.edu",
    "schoolName": "Kolkata Model School",
    "schoolSubDomain": "qkdtlj.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Anna University",
    "domain": "annauniversity.edu",
    "schoolName": "Hyderabad International School",
    "schoolSubDomain": "sohedt.edu",
    "status": "Active"
  },
  {
    "instituteName": "Pune University",
    "domain": "puneuniversity.edu",
    "schoolName": "Jaipur Global School",
    "schoolSubDomain": "lnndmo.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Anna University",
    "domain": "annauniversity.edu",
    "schoolName": "Mumbai Global School",
    "schoolSubDomain": "bezreh.edu",
    "status": "Active"
  },
  {
    "instituteName": "Kerala University",
    "domain": "keralauniversity.edu",
    "schoolName": "Trivandrum International School",
    "schoolSubDomain": "cwnjwj.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "University of Mumbai",
    "domain": "universityofmumbai.edu",
    "schoolName": "Trivandrum International School",
    "schoolSubDomain": "cjtjjw.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Osmania University",
    "domain": "osmaniauniversity.edu",
    "schoolName": "Delhi International School",
    "schoolSubDomain": "hrwywv.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Pune University",
    "domain": "puneuniversity.edu",
    "schoolName": "Delhi International School",
    "schoolSubDomain": "vcbcmx.edu",
    "status": "Active"
  },
  {
    "instituteName": "University of Mumbai",
    "domain": "universityofmumbai.edu",
    "schoolName": "Trivandrum International School",
    "schoolSubDomain": "tcnynj.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "University of Mumbai",
    "domain": "universityofmumbai.edu",
    "schoolName": "Mumbai Public School",
    "schoolSubDomain": "svwmzm.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Pune University",
    "domain": "puneuniversity.edu",
    "schoolName": "Hyderabad Global School",
    "schoolSubDomain": "ltmmgc.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Gujarat University",
    "domain": "gujaratuniversity.edu",
    "schoolName": "Chennai Central School",
    "schoolSubDomain": "ilcfun.edu",
    "status": "Active"
  },
  {
    "instituteName": "University of Mumbai",
    "domain": "universityofmumbai.edu",
    "schoolName": "Trivandrum Public School",
    "schoolSubDomain": "mmeqqx.edu",
    "status": "Active"
  },
  {
    "instituteName": "Calcutta University",
    "domain": "calcuttauniversity.edu",
    "schoolName": "Mumbai Public School",
    "schoolSubDomain": "clhhgk.edu",
    "status": "Active"
  },
  {
    "instituteName": "University of Mumbai",
    "domain": "universityofmumbai.edu",
    "schoolName": "Ahmedabad Global School",
    "schoolSubDomain": "usgzxf.edu",
    "status": "Active"
  },
  {
    "instituteName": "University of Mumbai",
    "domain": "universityofmumbai.edu",
    "schoolName": "Trivandrum Central School",
    "schoolSubDomain": "pbzlgc.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Pune University",
    "domain": "puneuniversity.edu",
    "schoolName": "Chennai Public School",
    "schoolSubDomain": "jrevrd.edu",
    "status": "Active"
  },
  {
    "instituteName": "Pune University",
    "domain": "puneuniversity.edu",
    "schoolName": "Jaipur Central School",
    "schoolSubDomain": "axnfxx.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Anna University",
    "domain": "annauniversity.edu",
    "schoolName": "Bangalore Public School",
    "schoolSubDomain": "mbdeby.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Bangalore University",
    "domain": "bangaloreuniversity.edu",
    "schoolName": "Hyderabad Public School",
    "schoolSubDomain": "vwcnec.edu",
    "status": "Inactive"
  },
  {
    "instituteName": "Osmania University",
    "domain": "osmaniauniversity.edu",
    "schoolName": "Pune International School",
    "schoolSubDomain": "uzccpz.edu",
    "status": "Inactive"
  }
];

export const schoolData: School[] = rawData.map((item, index) => ({
  id: index + 1,
  ...item,
  status: item.status as 'Active' | 'Inactive'
}));
