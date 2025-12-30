import { Client } from "basic-ftp";

async function testFtp() {
  const client = new Client();
  await client.access({
    host: process.env.CPANEL_FTP_HOST,
    user: process.env.CPANEL_FTP_USER,
    password: process.env.CPANEL_FTP_PASSWORD,
    secure: false,
  });

  console.log("FTP current directory:", await client.pwd());
  const list = await client.list();
  console.log("Contents of FTP root:");
  list.forEach(item => {
    console.log(item.name, item.isDirectory ? "Dir" : "File");
  });

  client.close();
}

testFtp();
