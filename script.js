//your JS code here. If required.
function findNthParent(element, level) {
  if (!element || level < 0) {
    return null; // Invalid input
  }

  let currentElement = element;
  for (let i = 0; i < level; i++) {
    if (currentElement.parentElement) {
      currentElement = currentElement.parentElement;
    } else {
      return null; // Parent at this level does not exist
    }
  }
  return ("The level of the element is: "currentElement);
}
