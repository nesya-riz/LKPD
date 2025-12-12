//dengan for
/*for (let tahun = 1600; tahun <= 2025; tahun++) {
	if (tahun % 4 !== 0) {
		console.log (`${tahun} : bukan tahun kabisat`);
	} else if ( tahun % 100 !== 0) {
		console.log (`${tahun} : tahun kabisat`) ;
	} else if ( tahun % 400 === 0) {
		console.log (`${tahun} : tahun kabisat`) ;
	} else {
		console.log (`${tahun} : bukan tahun kabisat`) ;
	}
}*/

//dengan while
/*let t = 1600
while (t <= 2025) {
	if (t % 4 !== 0) {
		console.log (`${t} : bukan tahun kabisat`);
	} else if ( t % 100 !== 0) {
		console.log (`${t} : tahun kabisat`) ;
	} else if ( t % 400 === 0) {
		console.log (`${t} : tahun kabisat`) ;
	} else {
		console.log (`${t} : bukan tahun kabisat`) ;
	}
	t++;
}*/

//dengan do while
let t = 1600;
do{
	if (t % 4 !== 0 ) {
		console.log (`${t} : bukan tahun kabisat`);
	} else if ( t % 100 !== 0) {
		console.log (`${t} : tahun kabisat`) ;
	} else if ( t % 400 === 0) {
		console.log (`${t} : tahun kabisat`) ;
	} else {
		console.log (`${t} : bukan tahun kabisat`) ;
		}
		t++;
}while (t <= 2025);