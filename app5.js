"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let soccer_japan = [
  {id:1, name:"塩貝健人", position:"FW", number:"25",team:"ヴォルフスブルク",league:"ブンデスリーガ２部"},
  {id:2, name:"前田大然", position:"MF", number:"38",team:"イプスウィッチ・タウン",league:"プレミアリーグ"},
  {id:3, name:"久保建英", position:"MF", number:"20",team:"レアル・ソシエダ",league:"ラ・リーガ"},
  {id:4, name:"鈴木彩艶", position:"GK", number:"1",team:"アストン・ヴィラ",league:"プレミアリーグ"},
  {id:5, name:"坂本達裕", position:"FW", number:"30",team:"コヴェントリー・シティ",league:"プレミアリーグ"},
]

let music = [
  {id:1, name:"Aimer", genre:"J-POP", song:"残響散歌", debut:"2011", style:"ソロ"},
  {id:2, name:"YOASOBI", genre:"J-POP", song:"アイドル", debut:"2019", style:"ユニット"},
  {id:3, name:"BUMP OF CHICKEN", genre:"J-POP", song:"天体観測", debut:"2000", style:"バンド"},
  {id:4, name:"RADWIMPS", genre:"J-POP", song:"前前前世", debut:"2005", style:"バンド"},
  {id:5, name:"Official髭男dism", genre:"J-POP", song:"Pretender", debut:"2018", style:"バンド"},
  {id:6, name:"SPYAIR", genre:"J-POP", song:"オレンジ", debut:"2010", style:"バンド"},
];

let ramen = [
  {id:1, name:"一蘭", type:"豚骨ラーメン", origin:"福岡県", menu:"天然とんこつラーメン", url:"https://ichiran.com/"},
  {id:2, name:"一風堂", type:"豚骨ラーメン", origin:"福岡県", menu:"白丸元味", url:"https://www.ippudo.com/"},
  {id:3, name:"山頭火", type:"塩ラーメン", origin:"北海道", menu:"しおらーめん", url:"https://www.santouka.co.jp/"},
  {id:4, name:"天下一品", type:"こってりラーメン", origin:"京都府", menu:"こってり", url:"https://www.tenkaippin.co.jp/"},
  {id:5, name:"中本", type:"味噌タンメン", origin:"東京都", menu:"蒙古タンメン", url:"https://www.moukotanmen-nakamoto.com/"},
];

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.redirect('keiyo');
});

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// Read
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

app.get("/soccer", (req, res) => {
  res.render("soccer", { data: soccer_japan });
});

app.get("/soccer/create", (req, res) => {
  res.redirect('/public/soccer_new.html');
});

app.get("/soccer/:number", (req, res) => {
  let number = Number(req.params.number);
  let detail = soccer_japan[number];

  if (!detail) {
    return res.status(404).send("選手が見つかりません");
  }

  res.render("soccer_detail", { data: detail });
});

app.get("/soccer/delete/:number", (req, res) => {
  soccer_japan.splice(req.params.number, 1);
  res.redirect("/soccer");
});

// Edit（編集画面）
app.get("/soccer/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = soccer_japan[number];

  if (!detail) {
    return res.status(404).send("選手が見つかりません");
  }

  res.render("soccer_edit", {id: number, data: detail});
});

// Update（更新処理）
app.post("/soccer/update/:number", (req, res) => {
  const number = Number(req.params.number);

  if (!soccer_japan[number]) {
    return res.status(404).send("選手が見つかりません");
  }

  soccer_japan[number].name = req.body.name;
  soccer_japan[number].position = req.body.position;
  soccer_japan[number].number = req.body.number;
  soccer_japan[number].team = req.body.team;
  soccer_japan[number].league = req.body.league;

  res.redirect("/soccer");
});

// Create（新規追加）
app.post("/soccer", (req, res) => {
  const id = soccer_japan.length + 1;
  const name = req.body.name;
  const position = req.body.position;
  const number = req.body.number;
  const team = req.body.team;
  const league = req.body.league;

  soccer_japan.push({
    id: id,
    name: name,
    position: position,
    number: number,
    team: team,
    league: league
  });

  res.redirect("/soccer");
});

// 一覧表示
app.get("/music", (req, res) => {
  res.render("music", {data: music});
});

// 新規追加画面
app.get("/music/create", (req, res) => {
  res.redirect("/public/music_new.html");
});

// 詳細表示
app.get("/music/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = music[number];

  if (!detail) {
    return res.status(404).send("歌手が見つかりません");
  }

  res.render("music_detail", {data: detail});
});

// 新規追加
app.post("/music", (req, res) => {
  const id = music.length + 1;
  const name = req.body.name;
  const genre = req.body.genre;
  const song = req.body.song;
  const debut = req.body.debut;
  const style = req.body.style;

  music.push({
    id: id,
    name: name,
    genre: genre,
    song: song,
    debut: debut,
    style: style
  });

  res.redirect("/music");
});

// 削除
app.get("/music/delete/:number", (req, res) => {
  const number = Number(req.params.number);

  if (!Number.isInteger(number) ||
      number < 0 || number >= music.length) {
    return res.status(404).send("歌手が見つかりません");
  }

  music.splice(number, 1);
  res.redirect("/music");
});

// 編集画面
app.get("/music/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = music[number];

  if (!detail) {
    return res.status(404).send("歌手が見つかりません");
  }

  res.render("music_edit", {id: number, data: detail});
});

// 更新処理
app.post("/music/update/:number", (req, res) => {
  const number = Number(req.params.number);

  if (!music[number]) {
    return res.status(404).send("歌手が見つかりません");
  }

  music[number].name = req.body.name;
  music[number].genre = req.body.genre;
  music[number].song = req.body.song;
  music[number].debut = req.body.debut;
  music[number].style = req.body.style;

  res.redirect("/music");
});
// 一覧表示
app.get("/ramen", (req, res) => {
  res.render("ramen", {data: ramen});
});

// 新規追加画面
app.get("/ramen/create", (req, res) => {
  res.redirect("/public/ramen_new.html");
});

// 詳細表示
app.get("/ramen/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = ramen[number];

  if (!detail) {
    return res.status(404).send("ラーメン店が見つかりません");
  }

  res.render("ramen_detail", {data: detail});
});

// 新規追加
app.post("/ramen", (req, res) => {
  const id = ramen.length + 1;
  const name = req.body.name;
  const type = req.body.type;
  const origin = req.body.origin;
  const menu = req.body.menu;
  const url = req.body.url;

  ramen.push({
    id: id,
    name: name,
    type: type,
    origin: origin,
    menu: menu,
    url: url
  });

  res.redirect("/ramen");
});

// 編集画面
app.get("/ramen/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = ramen[number];

  if (!detail) {
    return res.status(404).send("ラーメン店が見つかりません");
  }

  res.render("ramen_edit", {id: number, data: detail});
});

// 更新処理
app.post("/ramen/update/:number", (req, res) => {
  const number = Number(req.params.number);

  if (!ramen[number]) {
    return res.status(404).send("ラーメン店が見つかりません");
  }

  ramen[number].name = req.body.name;
  ramen[number].type = req.body.type;
  ramen[number].origin = req.body.origin;
  ramen[number].menu = req.body.menu;
  ramen[number].url = req.body.url;

  res.redirect("/ramen");
});

// 削除処理
app.get("/ramen/delete/:number", (req, res) => {
  const number = Number(req.params.number);

  if (!ramen[number]) {
    return res.status(404).send("ラーメン店が見つかりません");
  }

  ramen.splice(number, 1);
  res.redirect("/ramen");
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});


app.get("/janken2", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken2', display );
});



app.listen(8080, () => console.log("Example app listening on port 8080!"));
