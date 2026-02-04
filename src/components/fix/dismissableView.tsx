import { GestureHandlerRefContext } from "@react-navigation/stack";
import { FC, useCallback, useState } from "react";
import { NativeScrollEvent, NativeSyntheticEvent } from "react-native";
import { FlatList, ScrollView } from "react-native-gesture-handler";


export const DismissableFlatList: FC<any> = (props) => {
  const [scrolledTop, setScrolledTop] = useState(true);
  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrolledTop = event.nativeEvent.contentOffset.y <= 0;
    setScrolledTop(scrolledTop);
  }, []);

  return (
    <GestureHandlerRefContext.Consumer>
      {ref => (
        <FlatList
          waitFor={scrolledTop ? ref : undefined}
          simultaneousHandlers={scrolledTop ? ref : undefined}
          onScroll={onScroll}
          scrollEventThrottle={16}
          {...props}
        />
      )}
    </GestureHandlerRefContext.Consumer>
  );
}

export const DismissableScrollView: FC<any> = (props) => {
  const [scrolledTop, setScrolledTop] = useState(true);
  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrolledTop = event.nativeEvent.contentOffset.y <= 0;
    setScrolledTop(scrolledTop);
  }, []);

  return (
    <GestureHandlerRefContext.Consumer>
      {ref => (
        <ScrollView // from 'react-native-gesture-handler'
          waitFor={scrolledTop ? ref : undefined}
          simultaneousHandlers={scrolledTop ? ref : undefined}
          onScroll={onScroll}
          scrollEventThrottle={16}
          ref={(ref) => { props.getRef && props.getRef(ref)}}
          {...props}
        />
      )}
    </GestureHandlerRefContext.Consumer>
  );
}