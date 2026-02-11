// const fs = require(`fs`);

// const readableStream = fs.createReadStream(`./article.txt`,{highWaterMark: 10});

// readableStream.on(`readable`, () =>{
//     try {
//         process.stdout.write(`[${readableStream.read()}]`);
//     } catch (error) {
//         console.log(error);
//     }
// });

// readableStream.on(`end`,() => {
//     console.log(`Done`);
// })

/**
 * TODO:
 * Buatlah program untuk membaca teks input.txt dan menuliskannya ulang pada berkas output.txt
 * menggunakan teknik readable stream dan writable stream.
 */

const fs = require(`fs`);
const { resolve } = require(`path`);

const readabelStream = fs.createReadStream( resolve(__dirname, `./input.txt`),{highWaterMark: 10});
const writeableStream = fs.createWriteStream(resolve(__dirname, `./output.txt`));

readabelStream.on(`readable`, () => {
    try {
        writeableStream.write(`[${readabelStream.read()}]`);
        
    } catch (error) {
        console.log(error);
    }
});

readabelStream.on(`end`, () => {
    console.log(`end`);
})
