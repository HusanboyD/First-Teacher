 const backendDomain = "http://localhost:8080";
const SummaryApi = { 
    oqishKitob: {
    url: `${backendDomain}/api/oqishKitob`,
    method: "post",
  },
    matematikaKitob: {
    url: `${backendDomain}/api/matematikaKitob`,
    method: "post",
  },
    OnaTiliKitob: {
    url: `${backendDomain}/api/OnaTiliKitob`,
    method: "post",
  },
    onatilikaTest: {
    url: `${backendDomain}/api/onatilikaTest`,
    method: "post",
  },
    matematikaTest: {
    url: `${backendDomain}/api/matematikaTest`,
    method: "post",
  },
    oqishTest: {
    url: `${backendDomain}/api/oqishTest`,
    method: "post",
  },
    Oqishuvchilarpost: {
    url: `${backendDomain}/api/oqishuvchilarpost`,
    method: "post",
  },
    Tadbirlarpost: {
    url: `${backendDomain}/api/Tadbirlarpost`,
    method: "post",
  },
      matematikaKitobget: {
    url: `${backendDomain}/api/matematikaKitobget`,
    method: "get",
  },
      OnaTiliKitobget: {
    url: `${backendDomain}/api/OnaTiliKitobget`,
    method: "get",
  },
      oqishKitobget: {
    url: `${backendDomain}/api/oqishKitobget`,
    method: "get",
  },
      matematikatestget: {
    url: `${backendDomain}/api/matematiketestget`,
    method: "get",
  },
     onatilitestget: {
    url: `${backendDomain}/api/onatilitestget`,
    method: "get",
  },
      oqishtestget: {
    url: `${backendDomain}/api/oqishtestget`,
    method: "get",
  },
      tadbirlarget: {
    url: `${backendDomain}/api/tadbirlarget`,
    method: "get",
  },
      oquvchiGet: {
    url: `${backendDomain}/api/oquvchiGet`,
    method: "get",
  },
        matematikaput: {
    url: `${backendDomain}/api/matematikeput`,
    method: "put",
  },
        onatiliput: {
    url: `${backendDomain}/api/onatiliput`,
    method: "put",
  },
        oqishput: {
    url: `${backendDomain}/api/oqishput`,
    method: "put",
  },
        matematikatestupdate: {
    url: `${backendDomain}/api/matematikatestupdate`,
    method: "put",
  },
        ontilitestput: {
    url: `${backendDomain}/api/ontilitestput`,
    method: "put",
  },
        oqishtestPut: {
    url: `${backendDomain}/api/oqishtestPut`,
    method: "put",
  },
  Tadbirlarput: {
  url: `${backendDomain}/api/tadbirlarput`, 
  method: "put",
},
  Oquvchiput: {
  url: `${backendDomain}/api/oquvchiput`, 
  method: "put",
},
  OquvchimedalPut: {
  url: `${backendDomain}/api/oquvchimedalput`, 
  method: "put",
},
  Oquvchidelete: {
  url: `${backendDomain}/api/oquvchidelete`, 
  method: "delete",
},
  Tadbirlardelete: {
  url: `${backendDomain}/api/tadbirlarDelete`, 
  method: "delete",
},
  Ustozid: {
  url: `${backendDomain}/api/ustozid`, 
  method: "get",
},

  }
  export default SummaryApi;