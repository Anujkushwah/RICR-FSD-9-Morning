
// basic syntax
// element.remove();


const message = document.getElementById("message");
message.remove();

const cTitle = document.getElementById("courseTitle");
cTitle.remove();



// Removing element using javascript references
const notice = document.getElementById("notice");
notice.remove();


// Removing only the chile element
const noticeMessage = document.getElementById("noticeMessage");
noticeMessage.remove();



// Practical Example - Removing Notice
const announcement = document.getElementById("announcement");
const removeButton = document.getElementById("removeNotice");

removeButton.addEventListener("click", function () {
    announcement.remove();
});


