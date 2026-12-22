const LOCAL_STORAGE_DATA_KEY = "passwords";

function AddNewPassword() {
  const webNM = document.getElementById("websiteName").value.trim();
  const webURL = document.getElementById("websiteUrl").value.trim();
  const webUN = document.getElementById("websiteUserName").value.trim();
  const webPS = document.getElementById("websitePassword").value;
  const webCPS = document.getElementById("websiteCFPassword").value;

  if (!webNM || !webURL || !webUN || !webPS || !webCPS) {
    alert("All Fields Required");
    return;
  }

  if (webCPS !== webPS) {
    alert("Passwords Don't Match");
    return;
  }

  const packetId = Math.floor(Math.random() * 1000000);

  const passwordPacket = {
    PacketId: packetId,
    WebsiteName: webNM,
    WebsiteURL: webURL,
    WebsiteUserName: webUN,
    WebsitePassword: webPS,
  };

  const localStorageData = JSON.parse(localStorage.getItem(LOCAL_STORAGE_DATA_KEY)) || [];

  localStorageData.push(passwordPacket);
  localStorage.setItem(LOCAL_STORAGE_DATA_KEY, JSON.stringify(localStorageData));

  RenderData();
  ClearForm();
}

function RenderData() {
  const localStorageData = JSON.parse(localStorage.getItem(LOCAL_STORAGE_DATA_KEY)) || [];

  const TableBody = document.getElementById("dataTable");

  if (localStorageData <= 0) {
    TableBody.innerHTML = `<tr id="emptyState"><td colspan="5" class="text-center">No Saved Passwords</td></tr>`;
    return;
  }

  TableBody.innerHTML = "";

  localStorageData.forEach((packet, index) => {
    const TR = document.createElement("tr");
    TR.innerHTML = `
      <td>${index + 1}</td>
      <td>${packet.WebsiteName}</td>
      <td>${packet.WebsiteURL}</td>
      <td>${packet.WebsiteUserName}</td>
      <td>
        <button class="btn btn-primary" onclick="ViewPassword(${packet.PacketId})">View</button>
        <button class="btn btn-danger" onclick="DeletePassword(${packet.PacketId})">Delete</button>
      </td>
    `;
    TableBody.appendChild(TR);
  });
}

RenderData();

function DeleteItem(ItemID) {
  const localStorageData = JSON.parse(localStorage.getItem(LOCAL_STORAGE_DATA_KEY)) || [];
  if (localStorageData.length <= 0) {
    alert("No Saved Passwords to delete!");
    return;
  }

  alert(`Password Deleted Successfully with ID: ${ItemID}`);

  const newData = localStorageData.filter((packet) => packet.PacketId !== ItemID);

  localStorage.setItem(LOCAL_STORAGE_DATA_KEY, JSON.stringify(newData));

  RenderData();
}