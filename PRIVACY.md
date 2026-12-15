# Privacy

Test Sequencer runs on your computer. The only thing it sends is the update check below.

## What stays on your machine

- Sequence files, reports, results, databases, station settings and users. They live where you put them.
- **No telemetry.** The open source build has no analytics key, so it sends no usage events.
- The gRPC API listens on `127.0.0.1:50411` only. A remote listener is off until you turn it on in
  `api.json`, and it always uses mutual TLS.
- **Update check:** installed builds ask GitHub for the latest Test Sequencer release 15 seconds after start
  and every 6 hours. GitHub sees your IP address; nothing else is sent. Set `SQ_NO_UPDATE=1` to turn the
  automatic check off. Help > Check for Updates still works.
- Network calls you configure yourself: remote sequence calls, database connections, FTP Files steps, git.

## The TestFlow Agent button

The TestFlow Agent button opens TestFlow's web app in your browser. Test Sequencer itself sends nothing
to TestFlow: what you do in the web app is covered by TestFlow's own policy.

TestFlow's own policy: [testflowinc.com/legal/privacy](https://testflowinc.com/legal/privacy).

Questions: [ali@testflowinc.com](mailto:ali@testflowinc.com).
