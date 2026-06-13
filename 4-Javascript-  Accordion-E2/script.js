var buttonOne = document.getElementById('buttonOne');
var textOne = document.getElementById('textOne');
var buttonTwo = document.getElementById('buttonTwo');
var textTwo = document.getElementById('textTwo');
var buttonThree = document.getElementById('buttonThree');
var textThree = document.getElementById('textThree');
buttonOne.onclick = function button1()
{
	if(textOne.style.height == '0px' && textOne.style.opacity == '0')
	{	
		buttonOne.classList.add('minus');
		textOne.style.height = '60px';
		textOne.style.opacity = '1';
		textOne.style.background = '#EA5E3D';
		textOne.style.color = 'white';
		textOne.style.padding = '10px 10px 10px 10px';
	}
	else
	{
		buttonOne.classList.remove('minus');
		textOne.style.height = '0px'; 
		textOne.style.opacity = '0';
		textOne.style.padding = '0px 0px 0px 0px';
	}
}
buttonTwo.onclick = function button2()
{
	if(textTwo.style.height == '0px' && textTwo.style.opacity == '0')
	{	
		buttonTwo.classList.add('minus');
		textTwo.style.height = '60px';
		textTwo.style.opacity = '1';
		textTwo.style.background = '#EA5E3D';
		textTwo.style.color = 'white';
		textTwo.style.padding = '10px 10px 10px 10px';
	}
	else
	{
		buttonTwo.classList.remove('minus');
		textTwo.style.height = '0px'; 
		textTwo.style.opacity = '0';
		textTwo.style.padding = '0px 0px 0px 0px';
	}
}
buttonThree.onclick = function button3()
{
	if(textThree.style.height == '0px' && textThree.style.opacity == '0')
	{	
		buttonThree.classList.add('minus');
		textThree.style.height = '60px';
		textThree.style.opacity = '1';
		textThree.style.background = '#EA5E3D';
		textThree.style.color = 'white';
		textThree.style.padding = '10px 10px 10px 10px';
	}
	else
	{
		buttonThree.classList.remove('minus');
		textThree.style.height = '0px'; 
		textThree.style.opacity = '0';
		textThree.style.padding = '0px 0px 0px 0px';
	}
}