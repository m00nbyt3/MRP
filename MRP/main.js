const p = document.createElement('p');
p.className = 'c-subheading-4';

function payload()
{
	setTimeout(function()
	{
		const [mine,total] = document.querySelector('p[mee-heading="subheading4"]').textContent.split('/').map(s=>s.replace(/\D+/g,'').trim());

		const percent = Math.floor((mine*100)/total);

		p.textContent = percent + '% completado';

		document.querySelector('p[mee-heading="subheading4"]').insertAdjacentElement('afterend', p);
  }, 800)
}

function runWhenVisible() {
  if (document.visibilityState === 'visible')
    payload();
}

document.addEventListener('visibilitychange', runWhenVisible);
runWhenVisible();