# Fastest CSV Dedupe Sprint in Node

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/prisma-ui/csv-dedupe-dec18/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/prisma-ui/csv-dedupe-dec18/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

`main.ts` writes the entry program to `/output/entry.txt`: a short Node
program that reads the CSV in `/input`, prints the header once, and
removes exact duplicate data rows in one Set pass, keeping the first
occurrence and the original order.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Node.js 22, standard library only, no dependencies.
