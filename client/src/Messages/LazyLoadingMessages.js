import React, { lazy, Suspense} from "react";

const Messages = lazy(() => import('./Messages'));

const LazyLoadingMessages = (props) => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Messages  email={props.email} />
        </Suspense>
    )
}

export default LazyLoadingMessages;