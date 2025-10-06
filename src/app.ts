import Ffmpeg from "fluent-ffmpeg"
import { createReadStream } from "node:fs";
import { Stream } from "node:stream";

Ffmpeg.setFfmpegPath("/usr/bin/ffmpeg");
Ffmpeg.setFfprobePath("/usr/bin/ffprobe");

const filmStream = createReadStream("films/La.Mia.Vita.da.Zucchina.(2016).BDRip.H264.AC3.ITA.FRA.MultiSub.1080p.[iCV-MIRCrew].mkv", {
  start: 0, end: 20000000
})

function probeStream(stream: Stream.Readable) {
  Ffmpeg(stream)
  .ffprobe((err, metadata) => {
    console.log("probing: ")
    console.dir(metadata)
  })
}

function toMp4(stream: Stream.Readable) {
  Ffmpeg(stream)
    .format("mp4")
    .on("progress", progress => {
      console.log("progress: ", progress);
    })
    .on("codecData", codecData => {
      console.log("Codec data: ", codecData)
    })
    .on("start", cmd => {
      console.log("Starting conversion...", cmd);
    })
    .on("end", () => {
      console.log("Conversion is done!");
    })
    .on("error", (err, stdout, stderr) => {
      console.log("Cannot process video: " + err.message);
    })
    .on("stderr", line => {
      console.log("stderr from ffmpeg ->" + line);
    })
    .save("films/test2.webm")
}

// toMp4(filmStream)
probeStream(filmStream)