import React, { lazy, Suspense} from "react";

const Messages = lazy(() => import('./Messages'));

const LazyLoadingMessages = (props) => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Messages  uid={props.uid} />
        </Suspense>
    )
}

export default LazyLoadingMessages;