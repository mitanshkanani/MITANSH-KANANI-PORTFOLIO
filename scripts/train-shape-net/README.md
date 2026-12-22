# Training the shape network

The drawing demo runs the same network as [JavaCNNShaper](https://github.com/mitanshkanani/JavaCNNShaper).
`Train.java` trains those Java classes and exports the weights. With JavaCNNShaper cloned next to this repository:

```bash
cd scripts/train-shape-net
CNN=../../../JavaCNNShaper/src/main/java/com/shapedetection/shape_detection_cnn/cnn
javac -encoding UTF-8 -d /tmp/shape-net $CNN/layers/*.java $CNN/models/CNNModel.java Train.java
java -cp /tmp/shape-net Train
mv weights.json reference.json ../../src/lib/shape-net/
npm test
```

It takes about 30 seconds. The shipped weights scored 99.75% on 2,000 generated shapes held out from training.
That number is about generated shapes, not real people's drawings.
