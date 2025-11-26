// Adds two numbers and returns the result
function add ( number1, number2 )
{
  return number1 + number2;
}

// Subtracts number2 from number1
function subtract ( number1, number2 )
{
  return number1 - number2;
}

// Multiplies two numbers
function multiply ( number1, number2 )
{
  return number1 * number2;
}

// Divides number1 by number2
function divide ( number1, number2 )
{
  // Handle division by zero
  if ( number2 === 0 )
  {
    return "Error: Division by zero";
  }
  return number1 / number2;
}

function add ( number1, number2 ) { return number1 + number2; }
function subtract ( number1, number2 ) { return number1 - number2; }
function multiply ( number1, number2 ) { return number1 * number2; }
function divide ( number1, number2 ) { return number2 === 0 ? "Error: Division by zero" : number1 / number2; }

document.getElementById( 'add' ).addEventListener( 'click', function ()
{
  const number1 = parseFloat( document.getElementById( 'number1' ).value ) || 0;
  const number2 = parseFloat( document.getElementById( 'number2' ).value ) || 0;
  document.getElementById( 'calculation-result' ).textContent = add( number1, number2 );
} );

document.getElementById( 'subtract' ).addEventListener( 'click', function ()
{
  const number1 = parseFloat( document.getElementById( 'number1' ).value ) || 0;
  const number2 = parseFloat( document.getElementById( 'number2' ).value ) || 0;
  document.getElementById( 'calculation-result' ).textContent = subtract( number1, number2 );
} );

document.getElementById( 'multiply' ).addEventListener( 'click', function ()
{
  const number1 = parseFloat( document.getElementById( 'number1' ).value ) || 0;
  const number2 = parseFloat( document.getElementById( 'number2' ).value ) || 0;
  document.getElementById( 'calculation-result' ).textContent = multiply( number1, number2 );
} );

document.getElementById( 'divide' ).addEventListener( 'click', function ()
{
  const number1 = parseFloat( document.getElementById( 'number1' ).value ) || 0;
  const number2 = parseFloat( document.getElementById( 'number2' ).value ) || 0;
  document.getElementById( 'calculation-result' ).textContent = divide( number1, number2 );
} );
