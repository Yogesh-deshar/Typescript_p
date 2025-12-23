import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Popover } from "@/components/ui/popover";
import { PopoverContent, PopoverTrigger } from "@radix-ui/react-popover";

const Pratice = () => {
  return (
    <>
      <div className="w-80  m-auto  ">
        <div>
          <Card className="w-full max-w-sm">
            <div className="  border-b px-4 py-2">
              <CardHeader className=" flex justify-between items-center">
                <CardTitle className="font-semibold text-2xl">
                  TO do List
                </CardTitle>
                <CardAction>
                  <Button>Add</Button>
                </CardAction>
              </CardHeader>
            </div>
            <CardContent>
              <form action="">
                <input
                  type="text"
                  placeholder="Add your task"
                  className="border p-2 rounded-md w-full"
                  required
                />
              </form>
            </CardContent>

            <CardContent>
              <ul className="list-disc list-inside space-y-2">
                <li>Learn React</li>
                <li>Build a To-Do App</li>
                <li>Explore Shadcn UI</li>
              </ul>
            </CardContent>
          </Card>

          <Popover>
            <PopoverTrigger asChild>
              <Button className="mt-2 w-30">Open Popover</Button>
            </PopoverTrigger>
            <PopoverContent side="top" align="center" className="w-80">
              <div className="p-4 bg-white border rounded-md shadow-md mt-2">
                <p>This is the content inside the popover.</p>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </>
  );
};

export default Pratice;
